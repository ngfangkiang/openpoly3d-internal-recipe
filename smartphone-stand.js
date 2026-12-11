// Asset: smartphone_stand | Pack: office_tech | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'smartphone_stand',
    name: 'Stylized Ergonomic Smartphone Stand',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'tabletop', clearanceRadius: 0.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['tabletop_holder', 'adjustable_angle', 'cable_recess'],
    sceneTags: ['holder', 'stand', 'furniture', 'office', 'tech', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apple_silver', options: ['apple_silver', 'matte_obsidian', 'warm_oak', 'cyber_neon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.08, min: 0.07, max: 0.11, step: 0.01 },
        hasCableGrommet: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.3, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Apple Silver Stand', values: { colorway: 'apple_silver', accentColor: '', widthSpan: 0.08, hasCableGrommet: true, openAmount: 0.3, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Obsidian Base', values: { colorway: 'matte_obsidian', accentColor: '', widthSpan: 0.07, hasCableGrommet: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Oak Cradle', values: { colorway: 'warm_oak', accentColor: '', widthSpan: 0.11, hasCableGrommet: true, openAmount: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Late Night Cyber Stand', values: { colorway: 'cyber_neon', accentColor: '#FF3B6B', widthSpan: 0.09, hasCableGrommet: true, openAmount: 0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Aluminum Frame', values: { colorway: 'apple_silver', accentColor: '#00E5FF', widthSpan: 0.08, hasCableGrommet: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_artisan_desk', 'smart_wearable_ring', 'stylized_telemetry_screen', 'holographic_core'],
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

    const colorway = pick(options.colorway, ['apple_silver', 'matte_obsidian', 'warm_oak', 'cyber_neon'], 'apple_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.07, 0.11, 0.08);
    const hasCableGrommet = options.hasCableGrommet !== undefined ? Boolean(options.hasCableGrommet) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.3);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasCableGrommet, openAmount, nightMode, scale: S });

    const PALETTES = {
        apple_silver: { base: '#B8C4D0', trim: '#EEF5FB', frame: '#7A828E', grip: '#E2C285', glow: '#00E5FF' },
        matte_obsidian: { base: '#2E333B', trim: '#3A414A', frame: '#525964', grip: '#EEF5FB', glow: '#FF9E2C' },
        warm_oak: { base: '#9C6B3F', trim: '#6E4726', frame: '#5A3A22', grip: '#FFF6E5', glow: '#FF3B6B' },
        cyber_neon: { base: '#3A414A', trim: '#00E5FF', frame: '#2E333B', grip: '#FF3B6B', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.apple_silver;
    const glowHex = resolveHex(accentColor, pal.glow);

    // Ergonomic smartphone-scale design variables
    const L = strictLayout({
        S,
        baseW: widthSpan * S, baseH: 0.016 * S, baseD: 0.11 * S,
        armW: 0.024 * S, armH: 0.095 * S, armD: 0.012 * S,
        holderW: (widthSpan + 0.012) * S, holderH: 0.125 * S, holderD: 0.010 * S,
        holderLedgeD: 0.022 * S, holderLedgeH: 0.016 * S,
        hingeR: 0.012 * S, hingeW: 0.026 * S,
        tiltMaxDeg: 35
    });

    // 5-Tier Material setup matching standard style updating
    const matBase = makeMat('mat_stand_base', 'primary_surface', { color: pal.base, roughness: 0.28, metalness: 0.55 });
    const matTrim = makeMat('mat_stand_trim', 'secondary_trim', { color: pal.trim, roughness: 0.32, metalness: 0.20 });
    const matFrame = makeMat('mat_stand_frame', 'metal_hardware', { color: pal.frame, roughness: 0.25, metalness: 0.58 });
    const matGrip = makeMat('mat_stand_grip', 'cloth_accent', { color: pal.grip, roughness: 0.85, metalness: 0.02, microKind: 'rubber' });
    const matGlow = makeMat('mat_stand_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apple_silver;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stand_base) matByName.mat_stand_base.color.set(p.base);
        if (matByName.mat_stand_trim) matByName.mat_stand_trim.color.set(p.trim);
        if (matByName.mat_stand_frame) matByName.mat_stand_frame.color.set(p.frame);
        if (matByName.mat_stand_grip) matByName.mat_stand_grip.color.set(p.grip);
        if (matByName.mat_stand_glow) {
            matByName.mat_stand_glow.color.set(g);
            setDayEmissive(matByName.mat_stand_glow, g, 0.15);
            setNightEmissive(matByName.mat_stand_glow, g, 1.80);
        }
    });

    // --- Base Plate ---
    const baseMesh = markNamedPart(makeMesh('stand_base', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.008 * S, 2, 2.5), matBase));
    baseMesh.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseMesh);

    // Grip feet underneath the base plate to secure it
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`stand_grip_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.016 * S, 0.004 * S, 0.016 * S, 0.002 * S, 1, 2.6), matGrip);
            foot.position.set(sx * (L.baseW * 0.35), -0.001 * S, sz * (L.baseD * 0.35));
            animGroup.add(foot);
        }
    }

    // Optional structure enhancement: clean, recessed cable grommet channel at the rear of base
    if (hasCableGrommet) {
        const cableRecess = makeMesh('stand_cable_grommet', makeRecessedPanel(L.baseW * 0.35, L.baseH + 0.004 * S, 0.018 * S, 0.004 * S, L.baseH * 0.72, 0.002 * S, { upAxis: '+y' }), matTrim);
        cableRecess.position.set(0, L.baseH * 0.5 + 0.001 * S, -L.baseD * 0.28);
        animGroup.add(cableRecess);
    }

    // --- Bottom Stand Hinge ---
    const hingeY = L.baseH + L.hingeR * 0.3;
    const hingeBase = makeMesh('stand_base_hinge_mount', makeRoundedBox(L.hingeW * 1.3, L.hingeR * 1.4, L.hingeR * 1.4, 0.003 * S, 1, 2.6), matFrame);
    hingeBase.position.set(0, hingeY, -L.baseD * 0.1);
    animGroup.add(hingeBase);

    // --- Articulated Vertical Arm ---
    // Register structural hinge axis for back-and-forth arm tilt adjustment
    const armPivot = markNamedPart(mountPivotAtLocal('stand_arm_pivot', animGroup, [0, hingeY, -L.baseD * 0.1], {
        role: 'tilt_hinge', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-15, L.tiltMaxDeg] }, defaultOpenRatio: openAmount
    }));

    // Moving elements live inside the offset group to maintain zeroed local structures
    const previewTiltRad = (openAmount * L.tiltMaxDeg * Math.PI) / 180;
    const armOff = makeOffsetGroup(armPivot, 'stand_arm_offset', { rot: [previewTiltRad, 0, 0] });

    const armMesh = markNamedPart(makeMesh('stand_support_arm', makeRoundedBox(L.armW, L.armH, L.armD, 0.006 * S, 2, 2.5), matFrame));
    armMesh.position.set(0, L.armH * 0.5, 0);
    armOff.add(armMesh);

    // Dynamic light stripe highlighting the structural channel of the adjustable stand
    const lightStripe = makeMesh('stand_ambient_accent', makeRoundedBox(L.armW * 0.35, L.armH * 0.65, L.armD + 0.004 * S, 0.002 * S, 1, 2.6), matGlow);
    lightStripe.position.set(0, L.armH * 0.5, 0);
    armOff.add(lightStripe);

    // --- Top Cradle Plate & Ledge ---
    const cradleTopY = L.armH;
    const holderPivot = markNamedPart(mountPivotAtLocal('stand_holder_pivot', armOff, [0, cradleTopY, 0], {
        role: 'holder_hinge', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-10, 20] }, defaultOpenRatio: openAmount
    }));

    const holderPreviewTilt = (openAmount * 15 * Math.PI) / 180;
    const holderOff = makeOffsetGroup(holderPivot, 'stand_holder_offset', { rot: [holderPreviewTilt, 0, 0] });

    // Stylized phone cradle backing pad
    const holderBacking = markNamedPart(makeMesh('stand_holder_backing', makeRoundedBox(L.holderW, L.holderH, L.holderD, 0.010 * S, 2, 2.5), matBase));
    holderBacking.position.set(0, L.holderH * 0.45, L.holderD * 0.5);
    holderOff.add(holderBacking);

    // Protective rubber backing sheet to prevent tech hardware from scratching
    const protectivePad = makeMesh('stand_protective_rubber', makeRoundedBox(L.holderW * 0.85, L.holderH * 0.82, 0.003 * S, 0.003 * S, 1, 2.6), matGrip);
    protectivePad.position.set(0, L.holderH * 0.45, L.holderD + 0.002 * S);
    holderOff.add(protectivePad);

    // Holding ledges wrapping around front to cradle a device safely
    const baseLedge = makeMesh('stand_holding_ledge_base', makeRoundedBox(L.holderW, L.holderLedgeH, L.holderLedgeD, 0.004 * S, 1, 2.6), matBase);
    baseLedge.position.set(0, -L.holderLedgeH * 0.4, L.holderLedgeD * 0.5);
    holderOff.add(baseLedge);

    // Front lips of the holding hook wrapping upwards
    for (const sx of [-1, 1]) {
        const lip = makeMesh(`stand_holding_lip_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(L.holderW * 0.35, L.holderLedgeH * 1.5, 0.006 * S, 0.002 * S, 1, 2.6), matBase);
        lip.position.set(sx * (L.holderW * 0.28), L.holderLedgeH * 0.3, L.holderLedgeD + 0.002 * S);
        holderOff.add(lip);
    }

    // --- Sockets & Colliders ---
    addSocket('tabletop_center', holderOff, [0, L.holderH * 0.2, L.holderD * 1.2], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_stand_base', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}