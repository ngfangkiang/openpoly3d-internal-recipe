// Asset: pneumatic_exam_stool | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Description: A clinical-grade pneumatic examiner stool featuring a 5-star wheeled base, adjustable lifter, and vinyl seat.

export const meta = {
    id: 'pneumatic_exam_stool',
    name: 'Pneumatic Exam Stool',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.38, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_stool', 'adjustable_height', 'mobility_wheeled'],
    sceneTags: ['stool', 'chair', 'furniture', 'clinical', 'hospital', 'lab', 'office', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_teal', options: ['clinical_teal', 'hospital_blue', 'sterile_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stoolHeight: { type: 'number', group: 'proportion', default: 0.48, min: 0.40, max: 0.56, step: 0.04 },
        hasBackrest: { type: 'boolean', group: 'structure', default: false },
        footringStyle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Teal Exam Stool', values: { colorway: 'clinical_teal', accentColor: '', stoolHeight: 0.48, hasBackrest: false, footringStyle: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Low Stool', values: { colorway: 'sterile_white', accentColor: '', stoolHeight: 0.40, hasBackrest: false, footringStyle: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Ergonomic High Stool with Back', values: { colorway: 'hospital_blue', accentColor: '', stoolHeight: 0.56, hasBackrest: true, footringStyle: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Glow Indicator Lab Stool', values: { colorway: 'clinical_teal', accentColor: '#FF9E2C', stoolHeight: 0.50, hasBackrest: true, footringStyle: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Basic Clinic Stool', values: { colorway: 'sterile_white', accentColor: '#00E5FF', stoolHeight: 0.46, hasBackrest: false, footringStyle: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['sterile_medical_cart', 'operating_room_lamp', 'dental_exam_chair', 'lab_microscope_prop'],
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

    const colorway = pick(options.colorway, ['clinical_teal', 'hospital_blue', 'sterile_white'], 'clinical_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stoolHeight = clamp(options.stoolHeight, 0.40, 0.56, 0.48);
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : false;
    const footringStyle = options.footringStyle !== undefined ? Boolean(options.footringStyle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, stoolHeight, hasBackrest, footringStyle, nightMode, scale: S });

    const PALETTES = {
        clinical_teal: { vinyl: '#1E6B65', metal: '#B8C4D0', base: '#3A414A', trim: '#1E6B65', glow: '#00E5FF' },
        hospital_blue: { vinyl: '#22559C', metal: '#D4A24C', base: '#2E333B', trim: '#D4A24C', glow: '#FF9E2C' },
        sterile_white: { vinyl: '#EAEAEA', metal: '#B8C4D0', base: '#525964', trim: '#C93B4B', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    // Dimension planning
    const L = strictLayout({
        S,
        baseR: 0.30 * S,
        casterH: 0.06 * S,
        columnBaseY: 0.05 * S,
        seatR: 0.18 * S,
        seatThick: 0.07 * S,
        overallH: stoolHeight * S,
        metalThickness: 0.03 * S,
        backrestW: 0.24 * S,
        backrestH: 0.16 * S,
        backrestThick: 0.04 * S
    });

    // PBR Roughness settings
    const matVinyl = makeMat('mat_stool_vinyl', 'organic_skin', { color: pal.vinyl, roughness: 0.45, metalness: 0.05, microKind: 'leather' });
    const matChrome = makeMat('mat_stool_chrome', 'metal_hardware', { color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90 });
    const matBase = makeMat('mat_stool_base', 'secondary_trim', { color: pal.base, roughness: 0.60, metalness: 0.10 });
    const matIndicatorGlow = makeMat('mat_stool_glow', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stool_vinyl) matByName.mat_stool_vinyl.color.set(p.vinyl);
        if (matByName.mat_stool_chrome) matByName.mat_stool_chrome.color.set(p.metal);
        if (matByName.mat_stool_base) matByName.mat_stool_base.color.set(p.base);
        if (matByName.mat_stool_glow) {
            matByName.mat_stool_glow.color.set(g);
            setDayEmissive(matByName.mat_stool_glow, g, 0.20);
            setNightEmissive(matByName.mat_stool_glow, g, 1.60);
        }
    });

    // 1. Five-star star base and casters
    const baseCenter = makeMesh('stool_base_hub', makeRoundedBox(0.09 * S, 0.035 * S, 0.09 * S, 0.010 * S, 1, 2.5), matBase);
    baseCenter.position.set(0, L.casterH + 0.01 * S, 0);
    animGroup.add(baseCenter);

    for (let i = 0; i < 5; i++) {
        const rad = (i * Math.PI * 2) / 5;
        const cx = Math.cos(rad);
        const cz = Math.sin(rad);
        const tag = `leg_${i}`;

        // Star leg beam
        const legBeam = makeMesh(`stool_base_${tag}`, makeRoundedBox(0.045 * S, 0.03 * S, L.baseR * 0.9, 0.008 * S, 1, 2.5), matBase);
        legBeam.rotation.y = -rad + Math.PI / 2;
        legBeam.position.set(cx * L.baseR * 0.4, L.casterH + 0.005 * S, cz * L.baseR * 0.4);
        animGroup.add(legBeam);

        // Caster mount hood
        const casterHood = makeMesh(`stool_caster_hood_${tag}`, makeRoundedBox(0.038 * S, 0.035 * S, 0.038 * S, 0.006 * S, 1, 2.5), matBase);
        casterHood.position.set(cx * L.baseR * 0.85, L.casterH, cz * L.baseR * 0.85);
        
        // Caster wheels (Double-wheel style)
        const wheelGeo = makeLatheProfile([[0.02 * S, 0], [0.02 * S, 0.016 * S], [0, 0.016 * S]], 8);
        for (const offset of [-0.01 * S, 0.01 * S]) {
            const wheel = makeMesh(`stool_caster_wheel_${tag}_${offset > 0 ? 'l' : 'r'}`, wheelGeo, matBase);
            wheel.rotation.z = Math.PI / 2;
            wheel.position.set(cx * L.baseR * 0.85 + cz * offset, L.casterH * 0.5, cz * L.baseR * 0.85 - cx * offset);
            animGroup.add(wheel);
        }
        animGroup.add(casterHood);
        wheelGeo.dispose();
    }

    // 2. Main vertical cylinder column (Pneumatic shaft)
    const lowerStem = makeMesh('stool_outer_cylinder', makeRoundedBox(0.048 * S, L.overallH * 0.5, 0.048 * S, 0.005 * S, 2, 2.5), matBase);
    lowerStem.position.set(0, L.casterH + L.overallH * 0.25, 0);
    animGroup.add(lowerStem);

    const upperStem = makeMesh('stool_pneumatic_piston', makeRoundedBox(0.036 * S, L.overallH * 0.46, 0.036 * S, 0.004 * S, 2, 2.5), matChrome);
    upperStem.position.set(0, L.casterH + L.overallH * 0.60, 0);
    animGroup.add(upperStem);

    // Optional footring for higher configurations
    if (footringStyle) {
        const ringGeo = makeLatheProfile([[0.20 * S, 0], [0.212 * S, 0.012 * S], [0.19 * S, 0.012 * S], [0.18 * S, 0]], 12);
        const footRing = makeMesh('stool_footring', ringGeo, matChrome);
        footRing.position.set(0, L.casterH + 0.08 * S, 0);
        animGroup.add(footRing);

        // Footring spokes to central stem
        for (let j = 0; j < 4; j++) {
            const rSpoke = (j * Math.PI * 2) / 4;
            const sx = Math.cos(rSpoke);
            const sz = Math.sin(rSpoke);
            makeStrutBetween(`stool_footring_spoke_${j}`, [0, L.casterH + 0.086 * S, 0], [sx * 0.19 * S, L.casterH + 0.086 * S, sz * 0.19 * S], 0.01 * S, matChrome, { parent: animGroup, embed: 0.01 * S });
        }
        ringGeo.dispose();
    }

    // Height adjuster lever (Underseat)
    const leverStem = makeMesh('stool_adjuster_lever', makeRoundedBox(0.18 * S, 0.008 * S, 0.014 * S, 0.002 * S, 1, 2.5), matChrome);
    leverStem.rotation.y = 0.25;
    leverStem.position.set(0.08 * S, L.overallH - 0.03 * S, 0.04 * S);
    const leverHandle = makeMesh('stool_adjuster_handle', makeRoundedBox(0.045 * S, 0.014 * S, 0.024 * S, 0.004 * S, 1, 2.5), matBase);
    leverHandle.position.set(0.17 * S, L.overallH - 0.03 * S, 0.06 * S);
    animGroup.add(leverStem, leverHandle);

    // 3. Thick seat cushion (Clinical circular cushion)
    const seatTopY = L.overallH - L.seatThick * 0.5;
    const seatBasePlate = makeMesh('stool_seat_base_plate', makeRoundedBox(L.seatR * 1.88, 0.012 * S, L.seatR * 1.88, 0.004 * S, 1, 2.5), matBase);
    seatBasePlate.position.set(0, L.overallH - L.seatThick - 0.006 * S, 0);
    animGroup.add(seatBasePlate);

    const seatGeo = makeRoundedBox(L.seatR * 2.0, L.seatThick, L.seatR * 2.0, 0.022 * S, 3, 2.6);
    const seatMesh = markNamedPart(makeMesh('stool_seat_cushion', seatGeo, matVinyl));
    seatMesh.position.set(0, seatTopY, 0);
    animGroup.add(seatMesh);

    // Subtle aesthetic vinyl trim band (60-30-10 palette highlights)
    const trimGeo = makeLatheProfile([[L.seatR * 1.005, 0], [L.seatR * 1.012, 0.006 * S], [L.seatR * 1.005, 0.012 * S], [0, 0.012 * S]], 16);
    const trimRing = makeMesh('stool_seat_trim_ring', trimGeo, matChrome);
    trimRing.position.set(0, seatTopY - L.seatThick * 0.1, 0);
    animGroup.add(trimRing);
    trimGeo.dispose();

    // 4. Optional Backrest (Hinged system)
    if (hasBackrest) {
        const backSupportPivot = markNamedPart(mountPivotAtLocal('backrest_mount_pivot', animGroup, [0, L.overallH - L.seatThick, -L.seatR * 0.8], {
            role: 'backrest_tilt', kind: 'rotary_mechanism', axes: ['x'],
            limitsDeg: { x: [-10, 15] }
        }));
        const backOff = makeOffsetGroup(backSupportPivot, 'backrest_offset');

        // Strong curved steel back support bar
        makeStrutBetween('stool_back_support_lower', [0, 0, 0], [0, 0.16 * S, -0.06 * S], 0.018 * S, matChrome, { parent: backOff });
        makeStrutBetween('stool_back_support_upper', [0, 0.16 * S, -0.06 * S], [0, 0.32 * S, -0.04 * S], 0.016 * S, matChrome, { parent: backOff });

        // Backrest cushion
        const backrestMesh = markNamedPart(makeMesh('stool_backrest_cushion', makeRoundedBox(L.backrestW, L.backrestH, L.backrestThick, 0.012 * S, 2, 2.5), matVinyl));
        backrestMesh.position.set(0, 0.32 * S, -0.02 * S);
        backrestMesh.rotation.x = 0.08; // Slipped ergonomic forward tilt
        backOff.add(backrestMesh);
    }

    // Status Indicator / Night LED band on top piston casing
    const glowRingGeo = makeLatheProfile([[0.025 * S, 0], [0.026 * S, 0.008 * S], [0.025 * S, 0.016 * S], [0, 0.016 * S]], 10);
    const glowRing = makeMesh('stool_night_glow_band', glowRingGeo, matIndicatorGlow, false);
    glowRing.position.set(0, L.casterH + L.overallH * 0.48, 0);
    animGroup.add(glowRing);
    glowRingGeo.dispose();

    // Sockets and Colliders for integration
    addSocket('seat_point', animGroup, [0, L.overallH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_stool_base', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}