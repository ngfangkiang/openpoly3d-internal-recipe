// Asset: straw_stuffed_scarecrow | Pack: farm | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'straw_stuffed_scarecrow',
    name: 'Straw Stuffed Scarecrow',
    pack: 'farm',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['static_prop', 'destructible_debris', 'environmental_hazard'],
    sceneTags: ['farm', 'scarecrow', 'halloween', 'autumn', 'rustic', 'cozy_artisan_wood'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rustic_harvest', options: ['rustic_harvest', 'spooky_pumpkin', 'frosty_winter'] },
        hatStyle: { type: 'select', group: 'structure', default: 'conical_straw', options: ['conical_straw', 'ragged_fedora', 'none'] },
        strawFluffiness: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        hasPumpkinLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Scarecrow', values: { colorway: 'rustic_harvest', hatStyle: 'conical_straw', strawFluffiness: 1.0, hasPumpkinLantern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lean Strawman', values: { colorway: 'rustic_harvest', hatStyle: 'none', strawFluffiness: 0.8, hasPumpkinLantern: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Harvest Guardian', values: { colorway: 'rustic_harvest', hatStyle: 'ragged_fedora', strawFluffiness: 1.3, hasPumpkinLantern: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Spooky Lantern Night', values: { colorway: 'spooky_pumpkin', hatStyle: 'ragged_fedora', strawFluffiness: 1.1, hasPumpkinLantern: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Winter Sentinel', values: { colorway: 'frosty_winter', hatStyle: 'conical_straw', strawFluffiness: 1.0, hasPumpkinLantern: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_farm_fence', 'jack_o_lantern_stack', 'harvest_hay_bale', 'farmhouse_windmill'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, bakeConvexEdgeHighlight,
        inferSpatialPropRoleProfile, mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rustic_harvest', 'spooky_pumpkin', 'frosty_winter'], 'rustic_harvest');
    const hatStyle = pick(options.hatStyle, ['conical_straw', 'ragged_fedora', 'none'], 'conical_straw');
    const strawFluffiness = clamp(options.strawFluffiness, 0.8, 1.3, 1.0);
    const hasPumpkinLantern = options.hasPumpkinLantern !== undefined ? Boolean(options.hasPumpkinLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, hatStyle, strawFluffiness, hasPumpkinLantern, nightMode, scale: S });

    const PALETTES = {
        rustic_harvest: { flannel: '#C93B4B', rope: '#D4A24C', wood: '#6E4726', straw: '#E2C285', metal: '#3A414A', glow: '#FF9E2C' },
        spooky_pumpkin: { flannel: '#4A3525', rope: '#B85D3B', wood: '#3A414A', straw: '#EEF5FB', metal: '#2E333B', glow: '#FF3B6B' },
        frosty_winter: { flannel: '#2F6FD6', rope: '#EEF5FB', wood: '#525964', straw: '#EEF5FB', metal: '#B8C4D0', glow: '#00E5FF' }
    };

    const pal = PALETTES[colorway] || PALETTES.rustic_harvest;
    const glowHex = pal.glow;

    const L = strictLayout({
        S,
        standHeight: 2.1 * S,
        crossbarWidth: 1.4 * S,
        crossbarY: 1.55 * S,
        bodyH: 0.72 * S,
        bodyW: 0.32 * S,
        bodyD: 0.22 * S,
        headH: 0.28 * S,
        headRadius: 0.14 * S
    });

    // --- PBR Materials ---
    const matWood = makeMat('mat_scarecrow_wood', 'wood_natural', { color: pal.wood, roughness: 0.82, metalness: 0.04, microKind: 'bark' });
    const matFlannel = makeMat('mat_scarecrow_flannel', 'cloth_accent', { color: pal.flannel, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
    const matStraw = makeMat('mat_scarecrow_straw', 'primary_surface', { color: pal.straw, roughness: 0.78, metalness: 0.02, microKind: 'cork' });
    const matRope = makeMat('mat_scarecrow_rope', 'secondary_trim', { color: pal.rope, roughness: 0.85, metalness: 0.02 });
    const matMetal = makeMat('mat_scarecrow_metal', 'metal_hardware', { color: pal.metal, roughness: 0.32, metalness: 0.54 });
    const matGlow = makeMat('mat_scarecrow_glow', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.1,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.1, nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rustic_harvest;
        if (matByName.mat_scarecrow_wood) matByName.mat_scarecrow_wood.color.set(p.wood);
        if (matByName.mat_scarecrow_flannel) matByName.mat_scarecrow_flannel.color.set(p.flannel);
        if (matByName.mat_scarecrow_straw) matByName.mat_scarecrow_straw.color.set(p.straw);
        if (matByName.mat_scarecrow_rope) matByName.mat_scarecrow_rope.color.set(p.rope);
        if (matByName.mat_scarecrow_metal) matByName.mat_scarecrow_metal.color.set(p.metal);
        if (matByName.mat_scarecrow_glow) {
            matByName.mat_scarecrow_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_scarecrow_glow, p.glow, 0.1);
            setNightEmissive(matByName.mat_scarecrow_glow, p.glow, 1.5);
        }
    });

    // --- Base Group ---
    const baseGroup = animGroup;

    // --- Wooden Support Stand (Main Post + Crossbar) ---
    const standPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, L.standHeight, 0.08 * S, 0.01 * S, 2, 2.2), 0.04);
    const standPost = makeMesh('stand_post', standPostGeo, matWood);
    standPost.position.set(0, L.standHeight * 0.5, 0);
    baseGroup.add(standPost);
    standPostGeo.dispose();

    const crossbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crossbarWidth, 0.06 * S, 0.06 * S, 0.008 * S, 2, 2.2), 0.04);
    const crossbar = makeMesh('crossbar', crossbarGeo, matWood);
    crossbar.position.set(0, L.crossbarY, 0);
    baseGroup.add(crossbar);
    crossbarGeo.dispose();

    // Ground Dirt Plinth
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.6 * S, 0.04 * S, 0.6 * S, 0.02 * S, 2, 2.0), 0.05);
    const plinth = makeMesh('ground_plinth', plinthGeo, matWood);
    plinth.position.set(0, 0.02 * S, 0);
    baseGroup.add(plinth);
    plinthGeo.dispose();

    // --- Scarecrow Body Structure ---
    const bodyPivot = mountPivotAtLocal('body_pivot', baseGroup, [0, L.crossbarY - L.bodyH * 0.45, 0.04 * S], {
        role: 'torso', order: 'YXZ', limitsDeg: { y: [-15, 15], x: [-10, 10], z: [-5, 5] }
    });

    const torsoGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.04 * S, 2, 2.5, 1.0);
    const torsoMesh = markNamedPart(makeMesh('scarecrow_torso', torsoGeo, matFlannel));
    bodyPivot.add(torsoMesh);
    torsoGeo.dispose();

    // Rope Belt
    const ropeGeo = makeRoundedBox(L.bodyW * 1.08, 0.035 * S, L.bodyD * 1.08, 0.01 * S, 2, 2.0);
    const ropeBelt = makeMesh('rope_belt', ropeGeo, matRope);
    ropeBelt.position.set(0, -L.bodyH * 0.22, 0);
    bodyPivot.add(ropeBelt);
    ropeGeo.dispose();

    // --- Head (Sack Face) ---
    const headPivot = mountPivotAtLocal('head_pivot', bodyPivot, [0, L.bodyH * 0.5 + L.headH * 0.42, 0], {
        role: 'head', order: 'YXZ', limitsDeg: { y: [-25, 25], x: [-12, 12], z: [-10, 10] }
    });

    const headGeo = makeRoundedBox(L.headRadius * 2, L.headH, L.headRadius * 2, 0.06 * S, 2, 2.4);
    const headMesh = markNamedPart(makeMesh('scarecrow_head', headGeo, matStraw));
    headPivot.add(headMesh);
    headGeo.dispose();

    // Rope on Neck
    const neckRopeGeo = makeRoundedBox(L.headRadius * 1.6, 0.025 * S, L.headRadius * 1.6, 0.008 * S, 2, 2.0);
    const neckRope = makeMesh('neck_rope', neckRopeGeo, matRope);
    neckRope.position.set(0, -L.headH * 0.46, 0);
    headPivot.add(neckRope);
    neckRopeGeo.dispose();

    // Ragged Straw Hat Styles
    if (hatStyle !== 'none') {
        const hatGroup = makeOffsetGroup(headPivot, 'hat_offset', { pos: [0, L.headH * 0.45, 0], rot: [0.05, 0.04, -0.06] });
        if (hatStyle === 'conical_straw') {
            const brimGeo = new THREE.CylinderGeometry(0.24 * S, 0.25 * S, 0.015 * S, 16);
            const brim = makeMesh('hat_brim', brimGeo, matStraw);
            hatGroup.add(brim);

            const coneGeo = new THREE.CylinderGeometry(0.005 * S, 0.14 * S, 0.18 * S, 12);
            const cone = makeMesh('hat_cone', coneGeo, matStraw);
            cone.position.set(0, 0.09 * S, 0);
            hatGroup.add(cone);
        } else if (hatStyle === 'ragged_fedora') {
            const brimGeo = new THREE.CylinderGeometry(0.23 * S, 0.24 * S, 0.012 * S, 16);
            const brim = makeMesh('hat_brim', brimGeo, matFlannel);
            hatGroup.add(brim);

            const crownGeo = makeRoundedBox(0.20 * S, 0.12 * S, 0.20 * S, 0.03 * S, 2, 2.2);
            const crown = makeMesh('hat_crown', crownGeo, matFlannel);
            crown.position.set(0, 0.06 * S, 0);
            hatGroup.add(crown);

            const bandGeo = new THREE.CylinderGeometry(0.182 * S, 0.182 * S, 0.025 * S, 16);
            const band = makeMesh('hat_band', bandGeo, matRope);
            band.position.set(0, 0.01 * S, 0);
            hatGroup.add(band);
        }
    }

    // --- Arms (Flannel Sleeves with Straw Bundles Out) ---
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const armGroup = makeOffsetGroup(bodyPivot, `arm_${side}_offset`, {
            pos: [sgn * (L.bodyW * 0.46), L.bodyH * 0.32, 0],
            rot: [0, 0, sgn * 0.12]
        });

        // Sleeve extension
        const sleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.11 * S, 0.11 * S, 0.02 * S, 2, 2.2), 0.02);
        const sleeve = makeMesh(`sleeve_${side}`, sleeveGeo, matFlannel);
        sleeve.position.set(sgn * 0.24 * S, 0, 0);
        armGroup.add(sleeve);
        sleeveGeo.dispose();

        // Straw hands protruding
        const handStrawW = 0.22 * S * strawFluffiness;
        const handStrawGeo = makeRoundedBox(handStrawW, 0.09 * S, 0.09 * S, 0.015 * S, 2, 2.0);
        const handStraw = makeMesh(`straw_hand_${side}`, handStrawGeo, matStraw);
        handStraw.position.set(sgn * 0.44 * S, 0, 0);
        armGroup.add(handStraw);
        handStrawGeo.dispose();

        // Cuff Tie
        const cuffTieGeo = makeRoundedBox(0.025 * S, 0.12 * S, 0.12 * S, 0.005 * S, 2, 2.0);
        const cuffTie = makeMesh(`cuff_tie_${side}`, cuffTieGeo, matRope);
        cuffTie.position.set(sgn * 0.38 * S, 0, 0);
        armGroup.add(cuffTie);
        cuffTieGeo.dispose();
    }

    // --- Hanging Straw Legs ---
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const legGroup = makeOffsetGroup(bodyPivot, `leg_${side}_offset`, {
            pos: [sgn * 0.11 * S, -L.bodyH * 0.5, 0],
            rot: [0.15, 0, sgn * 0.04]
        });

        // Pant leg
        const pantGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.42 * S, 0.12 * S, 0.022 * S, 2, 2.2), 0.02);
        const pant = makeMesh(`pant_leg_${side}`, pantGeo, matFlannel);
        pant.position.set(0, -0.21 * S, 0);
        legGroup.add(pant);
        pantGeo.dispose();

        // Straw feet hanging out
        const footStrawH = 0.24 * S * strawFluffiness;
        const footStrawGeo = makeRoundedBox(0.09 * S, footStrawH, 0.09 * S, 0.015 * S, 2, 2.0);
        const footStraw = makeMesh(`straw_foot_${side}`, footStrawGeo, matStraw);
        footStraw.position.set(0, -0.42 * S, 0);
        legGroup.add(footStraw);
        footStrawGeo.dispose();

        // Leg Cuff Tie
        const legTieGeo = makeRoundedBox(0.13 * S, 0.022 * S, 0.13 * S, 0.005 * S, 2, 2.0);
        const legTie = makeMesh(`leg_tie_${side}`, legTieGeo, matRope);
        legTie.position.set(0, -0.34 * S, 0);
        legGroup.add(legTie);
        legTieGeo.dispose();
    }

    // --- Optional Glowing Jack-O'-Lantern (Hanging Pumpkin) ---
    if (hasPumpkinLantern) {
        const lanternGroup = makeOffsetGroup(crossbar, 'lantern_offset', {
            pos: [-0.44 * S, -0.22 * S, 0.12 * S],
            rot: [0.08, 0, 0.12]
        });

        // Hanging Chain/Rope
        const hangerGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.24 * S, 6);
        const hanger = makeMesh('lantern_hanger', hangerGeo, matRope);
        hanger.position.set(0, 0.12 * S, 0);
        lanternGroup.add(hanger);

        // Pumpkin Body
        const pumpkinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.21 * S, 0.24 * S, 0.06 * S, 2, 2.4), 0.04);
        const pumpkin = makeMesh('pumpkin_lantern_body', pumpkinGeo, matRope); // use rope color (orange/accent) or paint as glowing orange
        lanternGroup.add(pumpkin);
        pumpkinGeo.dispose();

        // Stem
        const stemGeo = new THREE.CylinderGeometry(0.015 * S, 0.022 * S, 0.05 * S, 8);
        const stem = makeMesh('pumpkin_stem', stemGeo, matWood);
        stem.position.set(0, 0.125 * S, 0);
        lanternGroup.add(stem);

        // Glowing Face Accents (Eyes + Mouth)
        const eyeL = makeMesh('pumpkin_eye_l', makeRoundedBox(0.035 * S, 0.035 * S, 0.01 * S, 0.005 * S, 2, 2.0), matGlow);
        eyeL.position.set(-0.05 * S, 0.02 * S, 0.12 * S);
        lanternGroup.add(eyeL);

        const eyeR = makeMesh('pumpkin_eye_r', makeRoundedBox(0.035 * S, 0.035 * S, 0.01 * S, 0.005 * S, 2, 2.0), matGlow);
        eyeR.position.set(0.05 * S, 0.02 * S, 0.12 * S);
        lanternGroup.add(eyeR);

        const mouth = makeMesh('pumpkin_mouth', makeRoundedBox(0.11 * S, 0.04 * S, 0.01 * S, 0.008 * S, 2, 2.0), matGlow);
        mouth.position.set(0, -0.04 * S, 0.12 * S);
        lanternGroup.add(mouth);
    }

    addSocket('head_top', headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'crow_bird', 'vfx_status']
    });

    addAutoCollider(baseGroup, { name: 'col_scarecrow_body', type: 'capsule', parentNode: baseGroup, layer: 'obstacle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            height: Number(L.standHeight.toFixed(4)),
            width: Number(L.crossbarWidth.toFixed(4))
        }
    });
}