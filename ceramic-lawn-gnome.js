// Asset: ceramic_lawn_gnome | Pack: ground_scatter | OpenPoly3D V1.0 Recipe
// Description: A charming stylized ceramic lawn gnome wearing a tall floppy red hat, cradling a tiny glowing lantern.

export const meta = {
    id: 'ceramic_lawn_gnome',
    name: 'Ceramic Lawn Gnome',
    pack: 'ground_scatter',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['sculpture', 'holiday_decor', 'light_source'],
    sceneTags: ['gnome', 'dwarf', 'statue', 'garden', 'lantern', 'vinyl_chibi', 'cozy_artisan_wood'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 34, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_garden', options: ['classic_garden', 'mossy_forest', 'autumn_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hatHeight: { type: 'number', group: 'proportion', default: 0.38, min: 0.32, max: 0.48, step: 0.04 },
        hasMushrooms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Garden Gnome', values: { colorway: 'classic_garden', accentColor: '', hatHeight: 0.38, hasMushrooms: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Forest Gnome', values: { colorway: 'mossy_forest', accentColor: '', hatHeight: 0.32, hasMushrooms: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Elder Autumn Guardian', values: { colorway: 'autumn_amber', accentColor: '', hatHeight: 0.48, hasMushrooms: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night Lantern Sentinel', values: { colorway: 'classic_garden', accentColor: '#FF9E2C', hatHeight: 0.42, hasMushrooms: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Peak Wanderer', values: { colorway: 'mossy_forest', accentColor: '#00E5FF', hatHeight: 0.46, hasMushrooms: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_garden_fence', 'cozy_pet_bed', 'food_bowl_kibble', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeSmoothBlob, makeLatheProfile, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_garden', 'mossy_forest', 'autumn_amber'], 'classic_garden');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hatHeight = clamp(options.hatHeight, 0.32, 0.48, 0.38);
    const hasMushrooms = options.hasMushrooms !== undefined ? Boolean(options.hasMushrooms) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, hatHeight, hasMushrooms, nightMode, scale: S });

    const PALETTES = {
        classic_garden: { hat: '#C93B4B', tunic: '#2F6FD6', beard: '#EEF5FB', skin: '#F4C6A8', base: '#56A846', glow: '#FF9E2C' },
        mossy_forest: { hat: '#2E6F40', tunic: '#9C6B3F', beard: '#FFF6E5', skin: '#F4C6A8', base: '#7A828E', glow: '#00E5FF' },
        autumn_amber: { hat: '#D4A24C', tunic: '#C93B4B', beard: '#FFF6E5', skin: '#F4C6A8', base: '#5A3A22', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_garden;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({ id: meta.id, name: meta.name, pack: meta.pack, archetype: 'interactive_prop', sceneTags: meta.sceneTags, colorway });
    const L = strictLayout({
        S,
        totalH: 0.72 * S,
        baseW: 0.38 * S,
        baseH: 0.05 * S,
        baseD: 0.38 * S,
        bodyW: 0.22 * S,
        bodyH: 0.24 * S,
        headW: 0.16 * S,
        headH: 0.15 * S,
        hatH: hatHeight * S,
        noseR: 0.024 * S,
        handR: 0.022 * S
    });

    const matBase = makeMat('mat_gnome_base', 'stone_mineral', { color: pal.base, roughness: 0.88, metalness: 0.0, microKind: 'stone' });
    const matTunic = makeMat('mat_gnome_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.74, metalness: 0.0, microKind: 'cloth_fold' });
    const matHat = makeMat('mat_gnome_hat', 'primary_surface', { color: pal.hat, roughness: 0.65, metalness: 0.02, microKind: 'leather' });
    const matBeard = makeMat('mat_gnome_beard', 'organic_skin', { color: pal.beard, roughness: 0.85, metalness: 0.02 });
    const matSkin = makeMat('mat_gnome_skin', 'organic_skin', { color: pal.skin, roughness: 0.55, metalness: 0.0 });
    const matMetal = makeMat('mat_gnome_metal', 'metal_hardware', { color: '#3A414A', roughness: 0.32, metalness: 0.55, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_gnome_glow', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_garden;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gnome_base) matByName.mat_gnome_base.color.set(p.base);
        if (matByName.mat_gnome_tunic) matByName.mat_gnome_tunic.color.set(p.tunic);
        if (matByName.mat_gnome_hat) matByName.mat_gnome_hat.color.set(p.hat);
        if (matByName.mat_gnome_beard) matByName.mat_gnome_beard.color.set(p.beard);
        if (matByName.mat_gnome_glow) {
            matByName.mat_gnome_glow.color.set(g);
            setDayEmissive(matByName.mat_gnome_glow, g, 0.40);
            setNightEmissive(matByName.mat_gnome_glow, g, 1.60);
        }
    });

    const rootGroup = markNamedPart(makeMesh('gnome_base_plinth', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.024 * S, 3, roleProfile.smoothness), matBase));
    rootGroup.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(rootGroup);

    const torsoGroup = makeOffsetGroup(rootGroup, 'gnome_torso_group', { rot: [0, 0, 0], pos: [0, L.baseH * 0.5, 0] });
    const bodyGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyW, 0.05 * S, 3, { segments: 4, smoothness: roleProfile.smoothness, taper: 0.90, taperAnchor: 'bottom' });
    const bodyMesh = markNamedPart(makeMesh('gnome_body_tunic', bodyGeo, matTunic));
    bodyMesh.position.set(0, L.bodyH * 0.5, 0);
    torsoGroup.add(bodyMesh);
    bodyGeo.dispose();

    const beltGeo = makeRoundedBox(L.bodyW * 1.05, 0.026 * S, L.bodyW * 1.05, 0.008 * S, 2, 2.5);
    const beltMesh = makeMesh('gnome_belt', beltGeo, matMetal);
    beltMesh.position.set(0, L.bodyH * 0.42, 0);
    torsoGroup.add(beltMesh);
    beltGeo.dispose();

    const buckleGeo = makeRoundedBox(0.045 * S, 0.034 * S, 0.012 * S, 0.004 * S, 1, 2.0);
    const buckleMesh = makeMesh('gnome_belt_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(0, L.bodyH * 0.42, L.bodyW * 0.52 + 0.002 * S);
    torsoGroup.add(buckleMesh);
    buckleGeo.dispose();

    const bootGeo = makeRoundedBox(0.048 * S, 0.036 * S, 0.075 * S, 0.012 * S, 2, 2.2);
    for (const sx of [-1, 1]) {
        const boot = makeMesh(`gnome_boot_${sx > 0 ? 'l' : 'r'}`, bootGeo, matMetal);
        boot.position.set(sx * 0.055 * S, 0.012 * S, 0.042 * S);
        torsoGroup.add(boot);
    }
    bootGeo.dispose();

    const headGroup = makeOffsetGroup(bodyMesh, 'gnome_head_group', { rot: [0, 0, 0], pos: [0, L.bodyH * 0.46, 0] });
    const headGeo = makeRoundedBox(L.headW, L.headH, L.headW * 0.94, 0.035 * S, 3, roleProfile.smoothness);
    const headMesh = markNamedPart(makeMesh('gnome_head', headGeo, matSkin));
    headMesh.position.set(0, L.headH * 0.5, 0);
    headGroup.add(headMesh);
    headGeo.dispose();

    const hatPivot = mountPivotAtLocal('hat_pivot', headGroup, [0, L.headH - 0.012 * S, 0]);
    const hatBaseGeo = makeLatheProfile([
        [0, 0], [L.headW * 0.52, 0.01 * S], [L.headW * 0.55, 0.03 * S],
        [L.headW * 0.48, 0.06 * S], [0.03 * S, L.hatH * 0.88], [0, L.hatH]
    ], 16);
    const hatMesh = markNamedPart(makeMesh('gnome_hat', hatBaseGeo, matHat));
    hatPivot.add(hatMesh);
    hatBaseGeo.dispose();

    const noseGeo = makeSmoothBlob(L.noseR, { scaleX: 1.25, scaleY: 0.95, scaleZ: 1.10 });
    const noseMesh = makeMesh('gnome_nose_button', noseGeo, matSkin, false);
    noseMesh.position.set(0, L.headH * 0.55, L.headW * 0.46);
    headGroup.add(noseMesh);
    noseGeo.dispose();

    const beardGroup = makeGroup('gnome_beard_cluster');
    const beardCenterGeo = makeSmoothBlob(0.052 * S, { scaleX: 1.25, scaleY: 1.60, scaleZ: 0.90 });
    const beardCenter = makeMesh('gnome_beard_center', beardCenterGeo, matBeard);
    beardCenter.position.set(0, -0.012 * S, L.headW * 0.32);
    beardGroup.add(beardCenter);
    beardCenterGeo.dispose();

    const sideFluffGeo = makeSmoothBlob(0.038 * S, { scaleX: 1.10, scaleY: 1.30, scaleZ: 0.85 });
    for (const sx of [-1, 1]) {
        const fluff = makeMesh(`gnome_beard_flank_${sx > 0 ? 'l' : 'r'}`, sideFluffGeo, matBeard);
        fluff.position.set(sx * 0.052 * S, 0.024 * S, L.headW * 0.28);
        fluff.rotation.y = sx * -0.15;
        fluff.rotation.z = sx * -0.22;
        beardGroup.add(fluff);
    }
    sideFluffGeo.dispose();

    const mustacheGeo = makeSmoothBlob(0.024 * S, { scaleX: 1.45, scaleY: 0.65, scaleZ: 0.65 });
    for (const sx of [-1, 1]) {
        const must = makeMesh(`gnome_mustache_${sx > 0 ? 'l' : 'r'}`, mustacheGeo, matBeard);
        must.position.set(sx * 0.026 * S, L.headH * 0.46, L.headW * 0.42);
        must.rotation.z = sx * -0.25;
        headGroup.add(must);
    }
    mustacheGeo.dispose();
    headGroup.add(beardGroup);

    const sleeveGeo = makeRoundedBox(0.038 * S, 0.12 * S, 0.038 * S, 0.01 * S, 2, 2.5);
    const gloveGeo = makeSmoothBlob(L.handR, { scaleX: 1.15, scaleY: 1.05, scaleZ: 1.15 });

    const sleeveL = makeMesh('gnome_sleeve_l', sleeveGeo, matTunic);
    sleeveL.position.set(0.11 * S, L.bodyH * 0.52, 0.05 * S);
    sleeveL.rotation.set(-0.25, 0.15, -0.35);
    const handL = makeMesh('gnome_hand_l', gloveGeo, matSkin);
    handL.position.set(0.12 * S, L.bodyH * 0.46, 0.12 * S);
    torsoGroup.add(sleeveL, handL);

    const sleeveR = makeMesh('gnome_sleeve_r', sleeveGeo, matTunic);
    sleeveR.position.set(-0.11 * S, L.bodyH * 0.52, 0.05 * S);
    sleeveR.rotation.set(-0.25, -0.15, 0.35);
    const handR = makeMesh('gnome_hand_r', gloveGeo, matSkin);
    handR.position.set(-0.12 * S, L.bodyH * 0.46, 0.12 * S);
    torsoGroup.add(sleeveR, handR);

    sleeveGeo.dispose();
    gloveGeo.dispose();

    const lanternPivot = mountPivotAtLocal('lantern_pivot', torsoGroup, [0, L.bodyH * 0.32, 0.18 * S], {
        role: 'luminaire_signage', order: 'XYZ', idleMotion: { spinRpm: 0, bobAmpMeters: 0.008 * S, bobHz: 0.5, swayAmpDeg: 4.5, swayHz: 0.5 }
    });

    const lantFrameGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.032 * S, 0.005 * S], [0.026 * S, 0.015 * S],
        [0.028 * S, 0.075 * S], [0.034 * S, 0.088 * S], [0.01 * S, 0.10 * S], [0, 0.10 * S]
    ], 10));
    const lantFrame = makeMesh('lantern_frame', lantFrameGeo, matMetal);
    lanternPivot.add(lantFrame);
    lantFrameGeo.dispose();

    const lantGlassGeo = makeLatheProfile([
        [0, 0.018 * S], [0.020 * S, 0.02 * S], [0.023 * S, 0.048 * S], [0.020 * S, 0.072 * S], [0, 0.072 * S]
    ], 10);
    const lantGlass = makeMesh('lantern_glow_core', lantGlassGeo, matGlow, false);
    lanternPivot.add(lantGlass);
    lantGlassGeo.dispose();

    if (hasMushrooms) {
        const capGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0.005 * S], [0.035 * S, 0.014 * S], [0.028 * S, 0.035 * S], [0, 0.035 * S]
        ], 10);
        const stemGeo = makeLatheProfile([
            [0, 0], [0.009 * S, 0], [0.007 * S, 0.036 * S], [0.008 * S, 0.045 * S], [0, 0.045 * S]
        ], 8);

        const mushGroup = makeGroup('gnome_mushrooms');

        const mush1 = makeGroup('mush_1');
        mush1.position.set(0.14 * S, 0.014 * S, -0.12 * S);
        mush1.rotation.set(0.12, 0, -0.18);
        const cap1 = makeMesh('mush_cap_1', capGeo, matHat);
        cap1.position.set(0, 0.036 * S, 0);
        const stem1 = makeMesh('mush_stem_1', stemGeo, matBeard);
        mush1.add(cap1, stem1);

        const mush2 = makeGroup('mush_2');
        mush2.position.set(0.17 * S, 0.012 * S, -0.06 * S);
        mush2.rotation.set(-0.15, 0.22, -0.22);
        mush2.scale.setScalar(0.72);
        const cap2 = makeMesh('mush_cap_2', capGeo, matTunic);
        cap2.position.set(0, 0.036 * S, 0);
        const stem2 = makeMesh('mush_stem_2', stemGeo, matBeard);
        mush2.add(cap2, stem2);

        mushGroup.add(mush1, mush2);
        rootGroup.add(mushGroup);

        capGeo.dispose();
        stemGeo.dispose();
    }

    addSocket('label_anchor', headGroup, [0, L.headH + L.hatH * 0.5, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('lantern_glow_anchor', lanternPivot, [0, 0.048 * S, 0], [0, 0, 0], { provides: 'light_source' });
    addAutoCollider(animGroup, { name: 'col_gnome_main', type: 'capsule', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}