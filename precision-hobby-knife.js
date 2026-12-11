// Asset: precision_hobby_knife | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
// Chunky vinyl_chibi precision craft hobby knife with knurled collet, #11 blade, bolster & lanyard

export const meta = {
    id: 'precision_hobby_knife',
    name: 'Precision Hobby Knife',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'precision_craft_tool', 'prismatic_lock_slider', 'energy_core'],
    sceneTags: ['tool', 'hobby_knife', 'craft', 'blade', 'scalpel', 'workshop', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'studio_yellow', options: ['studio_yellow', 'cobalt_pro', 'crimson_craft', 'titanium_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.16, min: 0.12, max: 0.22, step: 0.02 },
        collarWidth: { type: 'number', group: 'proportion', default: 0.074, min: 0.060, max: 0.092, step: 0.008 },
        hasLanyard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Studio Craft Knife', values: { colorway: 'studio_yellow', accentColor: '', bladeLength: 0.16, collarWidth: 0.074, hasLanyard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Micro Detail Scalpel', values: { colorway: 'cobalt_pro', accentColor: '', bladeLength: 0.12, collarWidth: 0.060, hasLanyard: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Pro Cutter', values: { colorway: 'crimson_craft', accentColor: '', bladeLength: 0.22, collarWidth: 0.092, hasLanyard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'LED Guide Night Edition', values: { colorway: 'titanium_slate', accentColor: '#00E5FF', bladeLength: 0.18, collarWidth: 0.076, hasLanyard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide-Collar Stencil Blade', values: { colorway: 'crimson_craft', accentColor: '#FF9E2C', bladeLength: 0.14, collarWidth: 0.088, hasLanyard: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['self_healing_cutting_mat', 'precision_craft_tweezers', 'hobby_paint_rack', 'model_sprue_nippers'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['studio_yellow', 'cobalt_pro', 'crimson_craft', 'titanium_slate'], 'studio_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.12, 0.22, 0.16);
    const collarWidth = clamp(options.collarWidth, 0.060, 0.092, 0.074);
    const hasLanyard = options.hasLanyard !== undefined ? Boolean(options.hasLanyard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeLength, collarWidth, hasLanyard, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        studio_yellow: { body: '#E5A92E', chuck: '#D4A24C', blade: '#DCE4EC', core: '#2E3440', grip: '#353B45', lanyard: '#C93B4B', glow: '#FF9E2C' },
        cobalt_pro: { body: '#2F6FD6', chuck: '#B8C4D0', blade: '#E0E7EE', core: '#272D38', grip: '#2E333B', lanyard: '#E5A92E', glow: '#00E5FF' },
        crimson_craft: { body: '#C93B4B', chuck: '#D4A24C', blade: '#DCE4EC', core: '#2A2E37', grip: '#343840', lanyard: '#3B8C5A', glow: '#FF9E2C' },
        titanium_slate: { body: '#5A6472', chuck: '#B8C4D0', blade: '#E2E9F0', core: '#232832', grip: '#2D323A', lanyard: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.studio_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const collarY = 0.126 * S;
    const chuckY = collarY + 0.044 * S;
    const bladeBaseY = chuckY + 0.056 * S;
    const bladeLen = bladeLength * S;

    const L = strictLayout({
        S,
        rBody: 0.021 * S,
        rGrip: 0.0255 * S,
        rTail: 0.026 * S,
        rChuck: 0.028 * S,
        rCollet: 0.020 * S,
        rRivet: 0.0052 * S,
        gripBotY: -0.072 * S,
        gripTopY: 0.072 * S,
        tailBotY: -0.168 * S,
        collarY,
        collarW: collarWidth * S,
        collarH: 0.046 * S,
        collarThickX: collarWidth * 0.78 * S,
        chuckY,
        bladeBaseY,
        bladeLen,
        bladeThickX: 0.014 * S,
        bladeTipY: bladeBaseY + bladeLen
    });

    const matBody = makeMat('mat_knife_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.08, weathering: roleProfile.weatheringPreset
    });
    const matGrip = makeMat('mat_knife_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.82, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matChuck = makeMat('mat_knife_chuck', 'metal_hardware', {
        color: pal.chuck, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matBlade = makeMat('mat_knife_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
    });
    const matCore = makeMat('mat_knife_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.80
    });
    const matLanyard = makeMat('mat_knife_lanyard', 'cloth_accent', {
        color: pal.lanyard, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLed = makeMat('mat_knife_led', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.studio_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_knife_body) matByName.mat_knife_body.color.set(p.body);
        if (matByName.mat_knife_chuck) matByName.mat_knife_chuck.color.set(p.chuck);
        if (matByName.mat_knife_blade) matByName.mat_knife_blade.color.set(p.blade);
        if (matByName.mat_knife_lanyard) matByName.mat_knife_lanyard.color.set(p.lanyard);
        if (matByName.mat_knife_led) {
            matByName.mat_knife_led.color.set(g);
            setDayEmissive(matByName.mat_knife_led, g, 0.30);
            setNightEmissive(matByName.mat_knife_led, g, 1.45);
        }
    });

    // 1. Contoured main anodized craft barrel
    const barrelGeo = makeLatheProfile([
        [0, -0.145 * S],
        [L.rBody * 0.92, -0.145 * S],
        [L.rBody * 0.96, -0.112 * S],
        [L.rBody * 1.02, -0.078 * S],
        [L.rBody * 0.98, 0.0],
        [L.rBody * 1.05, 0.078 * S],
        [L.rBody * 1.12, 0.112 * S],
        [L.rBody * 0.98, L.collarY + 0.015 * S],
        [0, L.collarY + 0.015 * S]
    ], 16);
    const barrelMesh = markNamedPart(makeMesh('knife_barrel_body', barrelGeo, matBody));
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    // 2. Tactile rubberized finger-grip sleeve & spiral ridges centered at [0, 0, 0]
    const gripGeo = makeLatheProfile([
        [0, L.gripBotY],
        [L.rGrip * 0.90, L.gripBotY],
        [L.rGrip * 1.02, L.gripBotY + 0.016 * S],
        [L.rGrip * 1.06, 0.0],
        [L.rGrip * 1.03, L.gripTopY - 0.016 * S],
        [L.rGrip * 0.90, L.gripTopY],
        [0, L.gripTopY]
    ], 16);
    const gripMesh = markNamedPart(makeMesh('knife_grip_sleeve', gripGeo, matGrip));
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const spiralGeo = wrapRibbonOnSurface(
        (y) => L.rGrip * (1.06 - 0.08 * Math.pow(y / L.gripTopY, 2)),
        L.gripBotY + 0.014 * S,
        L.gripTopY - 0.014 * S,
        { turns: 4.5, samples: 40, thickness: 0.0042 * S, width: 0.011 * S, embed: 0.0018 * S, profile: 'strap' }
    );
    animGroup.add(makeMesh('knife_grip_spiral', spiralGeo, matCore));
    spiralGeo.dispose();

    for (const [idx, ry] of [L.gripBotY - 0.005 * S, L.gripTopY + 0.005 * S, -0.114 * S].entries()) {
        const ringGeo = makeLatheProfile([
            [0, ry - 0.006 * S],
            [L.rGrip * 1.04, ry - 0.005 * S],
            [L.rGrip * 1.09, ry],
            [L.rGrip * 1.04, ry + 0.005 * S],
            [0, ry + 0.006 * S]
        ], 16);
        animGroup.add(makeMesh(`knife_trim_ring_${idx}`, ringGeo, matChuck));
        ringGeo.dispose();
    }

    // 3. Flared spare-blade tail cap & recessed hex plug
    const tailGeo = makeLatheProfile([
        [0, L.tailBotY],
        [L.rTail * 0.68, L.tailBotY],
        [L.rTail * 0.98, L.tailBotY + 0.010 * S],
        [L.rTail * 1.05, L.tailBotY + 0.028 * S],
        [L.rTail * 0.94, -0.116 * S],
        [0, -0.116 * S]
    ], 16);
    const tailMesh = markNamedPart(makeMesh('knife_tail_cap', tailGeo, matCore));
    animGroup.add(tailMesh);
    tailGeo.dispose();

    const buttGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.014 * S, 0.024 * S, 0.004 * S, 2, 2.4));
    const buttPlug = makeMesh('knife_tail_butt_plug', buttGeo, matChuck);
    buttPlug.position.set(0, L.tailBotY + 0.004 * S, 0);
    animGroup.add(buttPlug);
    buttGeo.dispose();

    // 4. Chunky anti-roll octagonal bolster collar & side finger rests
    const hw = L.collarW * 0.5;
    const hh = L.collarH * 0.5;
    const bolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, -hh * 0.58],
        [-hw * 0.66, -hh],
        [hw * 0.66, -hh],
        [hw, -hh * 0.58],
        [hw, hh * 0.58],
        [hw * 0.66, hh],
        [-hw * 0.66, hh],
        [-hw, hh * 0.58]
    ], L.collarThickX, 0.006 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.14);
    const bolsterMesh = markNamedPart(makeMesh('knife_bolster_collar', bolsterGeo, matCore));
    bolsterMesh.position.set(0, L.collarY, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.collarH * 0.68, L.collarW * 0.52, 0.004 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const fin = makeMesh(`knife_bolster_flange_${sx > 0 ? 'l' : 'r'}`, finGeo, matBody);
        fin.position.set(sx * (L.collarThickX * 0.48), L.collarY, 0);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`knife_bolster_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matChuck);
            riv.position.set(sx * (L.collarThickX * 0.46), L.collarY, sz * (hw * 0.68));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 5. Studio spec decal on unobstructed +X bolster flange
    const specMat = makeCanvasDecal('mat_knife_spec_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.chuck;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('#11', w * 0.5, h * 0.36, w - 44);
        ctx2d.fillStyle = pal.chuck;
        for (let i = 0; i < 7; i++) {
            const rx = 34 + i * 31;
            const rh = i % 2 === 0 ? 44 : 26;
            ctx2d.fillRect(rx, h - 26 - rh, 8, rh);
        }
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.20 });
    mountSurfaceDecal('knife_bolster_decal', bolsterMesh, specMat, [L.collarW * 0.34, L.collarH * 0.48], {
        face: '+x', surfaceOffset: 0.0085 * S, parent: animGroup
    });

    // 6. Precision LED guide lens under core_pivot (+Z front of bolster)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.collarY, hw + 0.004 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ledGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    corePivot.add(makeMesh('knife_core_led', ledGeo, matLed, false));
    ledGeo.dispose();

    // 7. Machined knurled collet lock ring, grip flutes & 4-jaw nosecone
    const chuckGeo = makeLatheProfile([
        [0, L.collarY + 0.014 * S],
        [L.rChuck * 0.94, L.collarY + 0.014 * S],
        [L.rChuck * 1.04, L.chuckY - 0.012 * S],
        [L.rChuck * 1.06, L.chuckY + 0.014 * S],
        [L.rChuck * 0.92, L.chuckY + 0.024 * S],
        [0, L.chuckY + 0.024 * S]
    ], 16);
    const chuckMesh = markNamedPart(makeMesh('knife_chuck_collar', chuckGeo, matChuck));
    animGroup.add(chuckMesh);
    chuckGeo.dispose();

    const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.032 * S, 0.008 * S, 0.0022 * S, 2, 2.3));
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const flute = makeMesh(`knife_chuck_flute_${i}`, fluteGeo, matCore);
        flute.position.set(Math.cos(ang) * (L.rChuck * 0.98), L.chuckY + 0.002 * S, Math.sin(ang) * (L.rChuck * 0.98));
        flute.rotation.y = -ang;
        animGroup.add(flute);
    }
    fluteGeo.dispose();

    const colletGeo = makeLatheProfile([
        [0, L.chuckY + 0.018 * S],
        [L.rCollet * 1.15, L.chuckY + 0.018 * S],
        [L.rCollet * 0.92, L.bladeBaseY - 0.004 * S],
        [L.rCollet * 0.66, L.bladeBaseY + 0.024 * S],
        [0, L.bladeBaseY + 0.024 * S]
    ], 16);
    const colletMesh = markNamedPart(makeMesh('knife_collet_cone', colletGeo, matChuck));
    animGroup.add(colletMesh);
    colletGeo.dispose();

    const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.034 * S, 0.026 * S, 0.003 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const jaw = makeMesh(`knife_collet_jaw_${sx > 0 ? 'l' : 'r'}`, jawGeo, matCore);
        jaw.position.set(sx * (L.bladeThickX * 0.56), L.bladeBaseY + 0.012 * S, 0.002 * S);
        animGroup.add(jaw);
    }
    jawGeo.dispose();

    // 8. Sculpted #11 precision hobby scalpel blade (+Y tip, +Z angled cutting edge, -Z straight spine)
    const bLen = L.bladeLen;
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.014 * S, 0],
        [0.016 * S, 0],
        [0.016 * S, bLen * 0.14],
        [0.036 * S, bLen * 0.22],
        [0.027 * S, bLen * 0.54],
        [0.012 * S, bLen * 0.84],
        [-0.002 * S, bLen],
        [-0.014 * S, bLen * 0.88]
    ], L.bladeThickX, 0.0042 * S, { axis: 'x', cornerRadius: 0.0035 * S, bevelSegments: 2 }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('knife_blade_main', bladeGeo, matBlade));
    bladeMesh.position.set(0, L.bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const keywayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.18, bLen * 0.22, 0.010 * S, 0.0025 * S, 2, 2.3));
    const keyway = makeMesh('knife_blade_keyway', keywayGeo, matCore);
    keyway.position.set(0, L.bladeBaseY + bLen * 0.28, -0.002 * S);
    animGroup.add(keyway);
    keywayGeo.dispose();

    // 9. Prismatic thumb-lock slider on +Z upper barrel
    const lockSliderPivot = markNamedPart(mountPivotAtLocal('lock_slider_pivot', animGroup, [0, 0.088 * S, L.rBody * 1.06], {
        role: 'blade_lock_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-0.016 * S, 0.016 * S] }, defaultOpenRatio: 0
    }));
    const sliderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.028 * S, 0.014 * S, 0.004 * S, 2, 2.4));
    lockSliderPivot.add(makeMesh('knife_lock_slider', sliderGeo, matBody));
    sliderGeo.dispose();

    // 10. Asymmetric spring-steel pocket clip on -Z back spine (back_34 focal detail)
    const clipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.010 * S, -0.095 * S],
        [0.002 * S, -0.095 * S],
        [0.004 * S, -0.082 * S],
        [-0.004 * S, 0.068 * S],
        [0.008 * S, 0.078 * S],
        [0.008 * S, 0.096 * S],
        [-0.012 * S, 0.092 * S],
        [-0.014 * S, -0.080 * S]
    ], 0.016 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.14);
    const clipMesh = markNamedPart(makeMesh('knife_pocket_clip', clipGeo, matChuck));
    clipMesh.position.set(0, -0.012 * S, -(L.rGrip + 0.006 * S));
    animGroup.add(clipMesh);
    clipGeo.dispose();

    const screwGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);
    for (const [idx, sy] of [0.074 * S, 0.060 * S].entries()) {
        const screw = makeMesh(`knife_clip_screw_${idx}`, screwGeo, matCore);
        screw.position.set(0, sy, -(L.rGrip + 0.016 * S));
        animGroup.add(screw);
    }
    screwGeo.dispose();

    // 11. Optional skinned wrist lanyard strap + cord bead on tail cap
    if (hasLanyard) {
        const ringGeo = new THREE.TorusGeometry(0.015 * S, 0.0042 * S, 6, 12);
        const tailRing = makeMesh('knife_tail_ring', ringGeo, matChuck);
        tailRing.position.set(0, L.tailBotY - 0.008 * S, 0);
        animGroup.add(tailRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.tailBotY - 0.012 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const lanyard = makeSkinnedTube('knife_lanyard_strap', [
            [0, 0, 0],
            [0.006 * S, -0.056 * S, -0.008 * S],
            [0.010 * S, -0.118 * S, -0.012 * S]
        ], [0.011 * S, 0.014 * S, 0.009 * S], matLanyard, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.28
        });
        for (const b of lanyard.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        const beadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.018 * S, 0.016 * S, 0.005 * S, 2, 2.5));
        const bead = makeMesh('knife_lanyard_bead', beadGeo, matCore);
        bead.position.set(lanyard.tipLocalPos[0], lanyard.tipLocalPos[1], lanyard.tipLocalPos[2]);
        lanyard.tipBone.add(bead);
        beadGeo.dispose();
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.bladeTipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_knife_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}