// Asset: ergonomic_mesh_chair | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Blueprint: A highly detailed, premium vinyl-chibi styled ergonomic mesh chair.
// Features a dynamic mesh back, contoured seating, 3D armrests, and an adjustable lumbar support assembly.
// Modeled with a robust five-star swivel caster base, central pneumatic cylinder, and tension dials.

export const meta = {
    id: 'ergonomic_mesh_chair',
    name: 'Ergonomic Mesh Chair',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_chair', 'adjustable_armrest', 'swivel_base'],
    sceneTags: ['chair', 'furniture', 'office', 'ergonomic', 'mesh', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'executive_onyx', options: ['executive_onyx', 'cyber_cyan', 'nordic_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatHeight: { type: 'number', group: 'proportion', default: 0.46, min: 0.38, max: 0.54, step: 0.02 },
        hasHeadrest: { type: 'boolean', group: 'structure', default: true },
        reclineAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Executive Onyx Chair', values: { colorway: 'executive_onyx', accentColor: '', seatHeight: 0.46, hasHeadrest: true, reclineAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Task Mesh Chair', values: { colorway: 'nordic_frost', accentColor: '', seatHeight: 0.38, hasHeadrest: false, reclineAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Tech Space Throne', values: { colorway: 'cyber_cyan', accentColor: '', seatHeight: 0.54, hasHeadrest: true, reclineAmount: 1.0, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Gamer Midnight Pod', values: { colorway: 'cyber_cyan', accentColor: '#FF3B6B', seatHeight: 0.48, hasHeadrest: true, reclineAmount: 0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ergonomic Task Stool', values: { colorway: 'nordic_frost', accentColor: '#00E5FF', seatHeight: 0.50, hasHeadrest: false, reclineAmount: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_artisan_desk', 'creator_audio_monitor', 'hologram_projector_pod', 'cozy_reading_nook'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['executive_onyx', 'cyber_cyan', 'nordic_frost'], 'executive_onyx');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatHeight = clamp(options.seatHeight, 0.38, 0.54, 0.46);
    const hasHeadrest = options.hasHeadrest !== undefined ? Boolean(options.hasHeadrest) : true;
    const reclineAmount = clamp(options.reclineAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatHeight, hasHeadrest, reclineAmount, nightMode, scale: S });

    const PALETTES = {
        executive_onyx: { frame: '#1E222A', mesh: '#2D3139', cushion: '#11141A', hardware: '#7C848E', glow: '#FF9E2C' },
        cyber_cyan: { frame: '#212E3B', mesh: '#235D7A', cushion: '#1A232E', hardware: '#B0C4DE', glow: '#00E5FF' },
        nordic_frost: { frame: '#EEF2F6', mesh: '#9BB8CD', cushion: '#E2E8F0', hardware: '#D1D5DB', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.executive_onyx;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseR: 0.32 * S,
        casterH: 0.07 * S,
        hubH: 0.06 * S,
        pistonH: seatHeight * S - 0.09 * S,
        seatW: 0.54 * S,
        seatD: 0.52 * S,
        seatThick: 0.065 * S,
        backW: 0.46 * S,
        backH: 0.58 * S,
        backThick: 0.045 * S,
        armW: 0.08 * S,
        armL: 0.24 * S,
        armH: 0.22 * S,
        headrestW: 0.28 * S,
        headrestH: 0.16 * S,
        reclineMaxAngle: 18 * (Math.PI / 180)
    });

    const matFrame = makeMat('mat_chair_frame', 'secondary_trim', { color: pal.frame, roughness: 0.35, metalness: 0.40 });
    const matMesh = makeMat('mat_chair_mesh', 'primary_surface', { color: pal.mesh, roughness: 0.65, metalness: 0.05, microKind: 'carbon_weave' });
    const matCushion = makeMat('mat_chair_cushion', 'organic_skin', { color: pal.cushion, roughness: 0.55, metalness: 0.02, microKind: 'leather' });
    const matHardware = makeMat('mat_chair_hardware', 'metal_hardware', { color: pal.hardware, roughness: 0.25, metalness: 0.55, hdrMetalness: 0.85 });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.executive_onyx;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_frame) matByName.mat_chair_frame.color.set(p.frame);
        if (matByName.mat_chair_mesh) matByName.mat_chair_mesh.color.set(p.mesh);
        if (matByName.mat_chair_cushion) matByName.mat_chair_cushion.color.set(p.cushion);
        if (matByName.mat_chair_hardware) matByName.mat_chair_hardware.color.set(p.hardware);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_glow, g, 0.15);
            setNightEmissive(matByName.mat_chair_glow, g, 1.80);
        }
    });

    const starHub = markNamedPart(makeMesh('chair_swivel_hub', makeLatheProfile([[0.06 * S, 0], [0.08 * S, L.hubH * 0.4], [0.04 * S, L.hubH], [0, L.hubH]], 12), matFrame));
    starHub.position.set(0, L.casterH, 0);
    animGroup.add(starHub);

    for (let i = 0; i < 5; i++) {
        const angle = (i * 2 * Math.PI) / 5;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);

        const legName = `chair_star_leg_${i}`;
        const armEnd = [cos * L.baseR, L.casterH + 0.015 * S, sin * L.baseR];
        makeStrutBetween(legName, [0, L.casterH + 0.03 * S, 0], armEnd, 0.03 * S, matFrame, { parent: animGroup, embed: 0.01 * S });

        const wheelY = L.casterH * 0.5;
        const casterY = L.casterH;
        const casterJoint = makeMesh(`chair_caster_joint_${i}`, makeRoundedBox(0.024 * S, 0.04 * S, 0.024 * S, 0.006 * S, 1, 2.6), matHardware);
        casterJoint.position.set(armEnd[0], casterY, armEnd[2]);

        const wheelL = makeMesh(`chair_wheel_l_${i}`, makeLatheProfile([[0.024 * S, 0], [0.024 * S, 0.01 * S], [0.022 * S, 0.016 * S], [0, 0.016 * S]], 10), matFrame);
        wheelL.rotation.z = Math.PI / 2;
        wheelL.position.set(armEnd[0] + cos * 0.015 * S, wheelY, armEnd[2] + sin * 0.015 * S);

        const wheelR = makeMesh(`chair_wheel_r_${i}`, makeLatheProfile([[0.024 * S, 0], [0.024 * S, 0.01 * S], [0.022 * S, 0.016 * S], [0, 0.016 * S]], 10), matFrame);
        wheelR.rotation.z = -Math.PI / 2;
        wheelR.position.set(armEnd[0] - cos * 0.015 * S, wheelY, armEnd[2] - sin * 0.015 * S);

        animGroup.add(casterJoint, wheelL, wheelR);
    }

    const cylinderY = L.casterH + L.hubH;
    const pistonOuter = makeMesh('chair_piston_housing', makeLatheProfile([[0.035 * S, 0], [0.035 * S, L.pistonH * 0.6], [0.03 * S, L.pistonH], [0, L.pistonH]], 12), matFrame);
    pistonOuter.position.set(0, cylinderY, 0);
    const pistonInner = makeMesh('chair_piston_cylinder', makeLatheProfile([[0.022 * S, 0], [0.022 * S, L.pistonH * 0.55], [0, L.pistonH * 0.55]], 10), matHardware);
    pistonInner.position.set(0, cylinderY + L.pistonH * 0.45, 0);
    animGroup.add(pistonOuter, pistonInner);

    const seatY = cylinderY + L.pistonH;
    const mechBracket = makeMesh('chair_seat_mechanism', makeRoundedBox(0.18 * S, 0.08 * S, 0.22 * S, 0.01 * S, 2, 2.5), matHardware);
    mechBracket.position.set(0, seatY - 0.03 * S, 0);
    const tensionDial = makeMesh('chair_tension_knob', makeLatheProfile([[0.028 * S, 0], [0.028 * S, 0.04 * S], [0.02 * S, 0.05 * S], [0, 0.05 * S]], 10), matFrame);
    tensionDial.position.set(0, seatY - 0.06 * S, 0.06 * S);
    animGroup.add(mechBracket, tensionDial);

    const seatAssembly = makeOffsetGroup(animGroup, 'chair_seat_group', { pos: [0, seatY, 0] });

    const seatPlate = markNamedPart(makeMesh('chair_seat_pan', makeRoundedBox(L.seatW, L.seatThick, L.seatD, 0.024 * S, 2, 2.5), matFrame));
    seatPlate.position.set(0, L.seatThick * 0.5, 0);
    const seatPad = makeMesh('chair_seat_mesh_cushion', makeRoundedBox(L.seatW - 0.03 * S, L.seatThick * 0.7, L.seatD - 0.03 * S, 0.02 * S, 2, 2.6), matCushion);
    seatPad.position.set(0, L.seatThick * 0.85, 0);
    seatAssembly.add(seatPlate, seatPad);

    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const armPivot = markNamedPart(mountPivotAtLocal(`chair_arm_pivot_${side}`, seatAssembly, [sx * (L.seatW * 0.5 + 0.02 * S), L.seatThick * 0.4, -0.04 * S], {
            role: 'armrest_hinge', kind: 'rotary_mechanism', axes: ['y'],
            limitsDeg: { y: sx > 0 ? [-15, 15] : [-15, 15] }
        }));
        const armOff = makeOffsetGroup(armPivot, `chair_arm_offset_${side}`);

        const armStrut = makeMesh(`chair_arm_upright_${side}`, makeRoundedBox(0.03 * S, L.armH, 0.045 * S, 0.008 * S, 1, 2.5), matFrame);
        armStrut.position.set(0, L.armH * 0.4, 0);

        const padMesh = makeMesh(`chair_arm_pad_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.armW, 0.035 * S, L.armL, 0.01 * S, 2, 2.6)), matCushion);
        padMesh.position.set(sx * 0.015 * S, L.armH, 0.02 * S);

        armOff.add(armStrut, padMesh);
    }

    const reclinePivot = markNamedPart(mountPivotAtLocal('chair_back_recline_pivot', seatAssembly, [0, L.seatThick * 0.3, -L.seatD * 0.46], {
        role: 'back_hinge', kind: 'rotary_mechanism', axes: ['x'],
        limitsDeg: { x: [-18, 0] }, defaultOpenRatio: reclineAmount
    }));
    const reclineAngle = -reclineAmount * L.reclineMaxAngle;
    const backOff = makeOffsetGroup(reclinePivot, 'chair_back_recline_offset', { rot: [reclineAngle, 0, 0] });

    const spineY = L.backH * 0.5;
    const spineUpright = makeMesh('chair_spine_upright', makeRoundedBox(0.07 * S, L.backH * 1.05, 0.035 * S, 0.01 * S, 1, 2.5), matFrame);
    spineUpright.position.set(0, spineY, -0.04 * S);

    const LumbarY = L.backH * 0.26;
    const lumbarPad = makeMesh('chair_lumbar_support', makeRoundedBox(L.backW * 0.72, 0.08 * S, 0.035 * S, 0.014 * S, 1, 2.5), matCushion);
    lumbarPad.position.set(0, LumbarY, 0.012 * S);

    const lumbarAccent = makeMesh('chair_lumbar_glow', makeRoundedBox(L.backW * 0.76, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.5), matGlow, false);
    lumbarAccent.position.set(0, LumbarY, -0.014 * S);
    backOff.add(spineUpright, lumbarPad, lumbarAccent);

    const backMeshFrame = markNamedPart(makeMesh('chair_backrest_frame', makeRoundedBox(L.backW, L.backH, L.backThick, 0.02 * S, 2, 2.5), matFrame));
    backMeshFrame.position.set(0, L.backH * 0.54, 0.02 * S);
    const backMeshPanel = makeMesh('chair_backrest_mesh', makeRoundedBox(L.backW - 0.045 * S, L.backH - 0.045 * S, L.backThick * 0.5, 0.01 * S, 2, 2.6), matMesh);
    backMeshPanel.position.set(0, L.backH * 0.54, 0.022 * S);
    backOff.add(backMeshFrame, backMeshPanel);

    if (hasHeadrest) {
        const headrestPivot = markNamedPart(mountPivotAtLocal('chair_headrest_pivot', backOff, [0, L.backH * 1.05, -0.02 * S], {
            role: 'headrest_tilt', kind: 'rotary_mechanism', axes: ['x'],
            limitsDeg: { x: [-12, 12] }
        }));
        const headrestOff = makeOffsetGroup(headrestPivot, 'chair_headrest_offset');

        const headrestStem = makeMesh('chair_headrest_stem', makeRoundedBox(0.04 * S, 0.12 * S, 0.024 * S, 0.006 * S, 1, 2.5), matFrame);
        headrestStem.position.set(0, 0.04 * S, 0);

        const headrestPad = makeMesh('chair_headrest_pad', bakeConvexEdgeHighlight(makeRoundedBox(L.headrestW, L.headrestH, 0.05 * S, 0.018 * S, 2, 2.6)), matCushion);
        headrestPad.position.set(0, 0.09 * S, 0.018 * S);

        headrestOff.add(headrestStem, headrestPad);
    }

    addSocket('seat_point', seatAssembly, [0, L.seatThick, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_chair_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}