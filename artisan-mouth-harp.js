// Asset: artisan_mouth_harp | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted khomus mouth harp on a velvet-lined walnut plinth with articulated spring reed, skinned silk tassel, and harmonic ring.
// Hardware: reed_pivot (X pitch), core_pivot, tassel_pivot -> tassel_1..3_bone, ring_1_pivot, label_anchor & grip sockets.

export const meta = {
    id: 'artisan_mouth_harp',
    name: 'Artisan Khomus Mouth Harp',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'musical_instrument', 'articulated_reed'],
    sceneTags: ['music', 'instrument', 'mouth_harp', 'khomus', 'artisan', 'product', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'siberian_brass', options: ['siberian_brass', 'forged_obsidian', 'jade_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowWidth: { type: 'number', group: 'proportion', default: 0.42, min: 0.36, max: 0.50, step: 0.02 },
        hasTassel: { type: 'boolean', group: 'structure', default: true },
        hasAcousticRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Siberian Brass Hero', values: { colorway: 'siberian_brass', accentColor: '', bowWidth: 0.42, hasTassel: true, hasAcousticRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Obsidian Harp', values: { colorway: 'forged_obsidian', accentColor: '', bowWidth: 0.36, hasTassel: false, hasAcousticRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Jade Copper', values: { colorway: 'jade_copper', accentColor: '', bowWidth: 0.50, hasTassel: true, hasAcousticRing: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Resonance Mode', values: { colorway: 'forged_obsidian', accentColor: '#00E5FF', bowWidth: 0.42, hasTassel: true, hasAcousticRing: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Classic Folk Tassel', values: { colorway: 'siberian_brass', accentColor: '#FF9E2C', bowWidth: 0.46, hasTassel: true, hasAcousticRing: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['artisan_wooden_kalimba', 'carved_harp_case', 'folk_bamboo_flute', 'studio_tuning_fork'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted, makeSkinnedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['siberian_brass', 'forged_obsidian', 'jade_copper'], 'siberian_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowWidth = clamp(options.bowWidth, 0.36, 0.50, 0.42);
    const hasTassel = options.hasTassel !== undefined ? Boolean(options.hasTassel) : true;
    const hasAcousticRing = options.hasAcousticRing !== undefined ? Boolean(options.hasAcousticRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bowWidth, hasTassel, hasAcousticRing, nightMode, scale: S });

    const PALETTES = {
        siberian_brass: { frame: '#C89B4B', brass: '#E0B866', wood: '#6E4726', velvet: '#8B2635', glow: '#FF9E2C', label: 'SIBERIAN BRASS' },
        forged_obsidian: { frame: '#3C4450', brass: '#D4A24C', wood: '#352B28', velvet: '#27364A', glow: '#00E5FF', label: 'FORGED OBSIDIAN' },
        jade_copper: { frame: '#B56B45', brass: '#D9A75A', wood: '#5A3D28', velvet: '#2D6A54', glow: '#4CE0B3', label: 'JADE COPPER' }
    };
    const pal = PALETTES[colorway] || PALETTES.siberian_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const footH = 0.024 * S;
    const plinthH = 0.14 * S;
    const plinthBotY = 0.016 * S;
    const plinthTopY = plinthBotY + plinthH;
    const padTopY = plinthTopY + 0.018 * S;
    const riserH = 0.105 * S;
    const riserTopY = padTopY + riserH;
    const bowHalfW = bowWidth * 0.5 * S;
    const bowBotY = riserTopY + 0.055 * S;
    const bowCenterY = bowBotY + bowHalfW * 0.86;
    const armGapHalfX = 0.044 * S;
    const rTube = 0.024 * S;
    const armCenterX = armGapHalfX + rTube * 0.92;
    const armTopY = bowCenterY + 0.62 * S;
    const reedBaseY = bowBotY + 0.026 * S;
    const reedBladeLen = (armTopY - reedBaseY) + 0.035 * S;

    const L = strictLayout({
        S, footH, plinthW: 0.68 * S, plinthH, plinthD: 0.48 * S,
        plinthBotY, plinthTopY, padTopY, riserH, riserTopY,
        bowHalfW, bowBotY, bowCenterY, armGapHalfX, rTube, armCenterX,
        armTopY, reedBaseY, reedBladeLen
    });

    const matFrame = makeMat('mat_harp_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matBrass = makeMat('mat_harp_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92
    });
    const matReed = makeMat('mat_harp_reed', 'metal_hardware', {
        color: '#D6E0EA', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
    });
    const matWood = makeMat('mat_harp_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_harp_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_harp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.siberian_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_harp_frame) matByName.mat_harp_frame.color.set(p.frame);
        if (matByName.mat_harp_brass) matByName.mat_harp_brass.color.set(p.brass);
        if (matByName.mat_harp_wood) matByName.mat_harp_wood.color.set(p.wood);
        if (matByName.mat_harp_velvet) matByName.mat_harp_velvet.color.set(p.velvet);
        if (matByName.mat_harp_glow) {
            matByName.mat_harp_glow.color.set(g);
            setDayEmissive(matByName.mat_harp_glow, g, 0.30);
            setNightEmissive(matByName.mat_harp_glow, g, 1.45);
        }
    });

    // ---- 1. Artisan Hardwood Display Plinth & Spec Plaque ----
    const plinth = markNamedPart(makeMesh(
        'showcase_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
        matWood
    ));
    plinth.position.set(0, L.plinthBotY + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.095 * S, L.footH, 0.095 * S, 0.008 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
            foot.position.set(sx * (L.plinthW * 0.40), L.footH * 0.5, sz * (L.plinthD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const velvetPad = markNamedPart(makeMesh(
        'showcase_velvet_pad',
        makeRoundedBox(L.plinthW * 0.84, 0.024 * S, L.plinthD * 0.78, 0.010 * S, 2, 2.2),
        matVelvet
    ));
    velvetPad.position.set(0, L.plinthTopY + 0.006 * S, 0);
    animGroup.add(velvetPad);

    const rearRecess = makeMesh(
        'plinth_rear_stamp_bay',
        makeRecessedPanel(L.plinthW * 0.54, L.plinthH * 0.56, 0.036 * S, 0.022 * S, 0.016 * S, 0.005 * S),
        matBrass
    );
    rearRecess.rotation.y = Math.PI;
    rearRecess.position.set(0, L.plinthBotY + L.plinthH * 0.5, -L.plinthD * 0.5 + 0.008 * S);
    animGroup.add(rearRecess);

    const plaqueHousing = markNamedPart(makeMesh(
        'showcase_plaque_bezel',
        makeRoundedBox(0.34 * S, 0.084 * S, 0.038 * S, 0.010 * S, 2, 2.5),
        matBrass
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.008 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_harp_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161412';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('KHOMUS · KEY OF C', w * 0.5, h * 0.38, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = '600 24px sans-serif';
        ctx2d.fillText(pal.label, w * 0.5, h * 0.72, w - 64);
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.060 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- 2. Brass Cradle Support Assembly ----
    const riserGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.088 * S, 0.022 * S], [0.056 * S, 0.042 * S],
        [0.044 * S, 0.088 * S], [0.058 * S, L.riserH], [0, L.riserH]
    ], 18);
    const riserCollar = markNamedPart(makeMesh('cradle_riser_collar', riserGeo, matBrass));
    riserCollar.position.set(0, L.padTopY - 0.012 * S, 0);
    animGroup.add(riserCollar);

    makeStrutBetween('cradle_center_pin', [0, L.riserTopY - 0.020 * S, 0], [0, L.bowBotY + 0.018 * S, 0], [0.020 * S, 0.016 * S], matBrass, {
        embed: 0.012 * S, radialSeg: 10, parent: animGroup
    });

    const cradlePadGeo = makeRoundedBox(0.056 * S, 0.036 * S, 0.068 * S, 0.010 * S, 2, 2.3);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const armEndX = sx * (L.bowHalfW * 0.64);
        const armEndY = L.bowBotY + L.bowHalfW * 0.24;
        makeStrutBetween(
            `cradle_arm_${tag}`,
            [sx * 0.026 * S, L.riserTopY - 0.022 * S, 0],
            [armEndX, armEndY, 0],
            [0.016 * S, 0.014 * S],
            matBrass,
            { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
        );
        const pad = makeMesh(`cradle_pad_${tag}`, cradlePadGeo, matVelvet);
        pad.position.set(armEndX, armEndY + 0.008 * S, 0);
        pad.rotation.z = sx * -0.45;
        animGroup.add(pad);
    }
    cradlePadGeo.dispose();

    // ---- 3. Sculpted Forged Keyhole Mouth Harp Frame ----
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const bowPts = [
            [0, L.bowBotY, 0],
            [sx * L.bowHalfW * 0.42, L.bowBotY + L.bowHalfW * 0.06, 0],
            [sx * L.bowHalfW * 0.84, L.bowBotY + L.bowHalfW * 0.34, 0],
            [sx * L.bowHalfW, L.bowCenterY, 0],
            [sx * L.bowHalfW * 0.90, L.bowCenterY + L.bowHalfW * 0.48, 0],
            [sx * L.bowHalfW * 0.48, L.bowCenterY + L.bowHalfW * 0.78, 0],
            [sx * L.armCenterX, L.bowCenterY + L.bowHalfW * 0.96, 0],
            [sx * L.armCenterX, (L.bowCenterY + L.bowHalfW * 0.96 + L.armTopY) * 0.5, 0],
            [sx * L.armCenterX, L.armTopY, 0]
        ];
        const bowRadii = [
            L.rTube * 1.18, L.rTube * 1.16, L.rTube * 1.12, L.rTube * 1.08,
            L.rTube * 1.02, L.rTube * 0.94, L.rTube * 0.90, L.rTube * 0.86, L.rTube * 0.82
        ];
        const bowGeo = bakeConvexEdgeHighlight(makeTaperedTube(bowPts, bowRadii, 36, 12, {
            profile: 'rect', aspect: 1.25, squareness: 0.65, normalHint: [0, 0, 1], capEnds: true
        }), 0.12);
        animGroup.add(markNamedPart(makeMesh(`harp_frame_bow_${tag}`, bowGeo, matFrame)));

        const armTip = makeMesh(
            `harp_arm_tip_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.044 * S, 0.062 * S, 0.012 * S, 2, 2.4), 0.10),
            matBrass
        );
        armTip.position.set(sx * L.armCenterX, L.armTopY + 0.008 * S, 0);
        animGroup.add(armTip);

        const deckLen = L.armTopY - (L.bowCenterY + L.bowHalfW * 0.98);
        const armEdge = makeMesh(
            `harp_arm_edge_${tag}`,
            makeRoundedBox(0.012 * S, deckLen, 0.044 * S, 0.004 * S, 2, 2.4),
            matBrass
        );
        armEdge.position.set(sx * (L.armCenterX - L.rTube * 0.72), L.armTopY - deckLen * 0.5 - 0.010 * S, 0);
        animGroup.add(armEdge);

        const fingerRest = makeMesh(
            `harp_finger_rest_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.135 * S, 0.072 * S, 0.014 * S, 2, 2.3), 0.10),
            matBrass
        );
        fingerRest.position.set(sx * (L.bowHalfW + 0.016 * S), L.bowCenterY, 0);
        animGroup.add(fingerRest);
    }

    // ---- 4. Forged Clamp Bolster, Rivets & Resonance Core Medallion ----
    const clampBlock = markNamedPart(makeMesh(
        'harp_clamp_block',
        bakeConvexEdgeHighlight(makeRoundedBox(0.128 * S, 0.098 * S, 0.096 * S, 0.020 * S, 3, 2.4), 0.10),
        matFrame
    ));
    clampBlock.position.set(0, L.bowBotY + 0.006 * S, 0);
    animGroup.add(clampBlock);

    const clampBand = makeMesh(
        'harp_clamp_band',
        makeRoundedBox(0.140 * S, 0.046 * S, 0.106 * S, 0.012 * S, 2, 2.4),
        matBrass
    );
    clampBand.position.set(0, L.bowBotY + 0.006 * S, 0);
    animGroup.add(clampBand);

    const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const rivet = makeMesh(`harp_clamp_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            rivet.position.set(sx * 0.046 * S, L.bowBotY + 0.006 * S, sz * 0.052 * S);
            animGroup.add(rivet);
        }
    }
    rivetGeo.dispose();

    const rearBoss = makeMesh(
        'harp_clamp_rear_boss',
        makeLatheProfile([[0, 0], [0.030 * S, 0], [0.028 * S, 0.014 * S], [0.016 * S, 0.022 * S], [0, 0.024 * S]], 14),
        matBrass
    );
    rearBoss.rotation.x = -Math.PI * 0.5;
    rearBoss.position.set(0, L.bowBotY + 0.006 * S, -0.048 * S);
    animGroup.add(rearBoss);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bowBotY + 0.006 * S, 0.056 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 10, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGem = makeMesh('harp_core_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0))), matGlow, false);
    coreGem.scale.set(1.0, 1.0, 0.65);
    corePivot.add(coreGem);

    // ---- 5. Articulated Plucking Reed & Trigger Loop (X-Axis Pitch) ----
    const reedPivot = markNamedPart(mountPivotAtLocal('reed_pivot', animGroup, [0, L.reedBaseY, 0], {
        role: 'harp_reed', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-16, 16] },
        idleMotion: { swayAmpDeg: 4.5, swayHz: 3.2 }
    }));

    const reedWedge = makeMesh('harp_reed_wedge', makeRoundedBox(0.052 * S, 0.054 * S, 0.036 * S, 0.008 * S, 2, 2.4), matBrass);
    reedWedge.position.set(0, 0.014 * S, 0);
    reedPivot.add(reedWedge);

    const reedBlade = markNamedPart(makeMesh(
        'harp_reed_blade',
        bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, L.reedBladeLen, 0.011 * S, 0.003 * S, 2, 2.4, 0.46), 0.14),
        matReed
    ));
    reedBlade.position.set(0, L.reedBladeLen * 0.5, 0);
    reedPivot.add(reedBlade);

    const triggerY = L.reedBladeLen - 0.012 * S;
    const triggerPts = [
        [0, triggerY - 0.015 * S, 0],
        [0, triggerY + 0.022 * S, 0.006 * S],
        [0, triggerY + 0.044 * S, 0.036 * S],
        [0, triggerY + 0.046 * S, 0.082 * S],
        [0, triggerY + 0.072 * S, 0.116 * S],
        [0, triggerY + 0.104 * S, 0.104 * S],
        [0, triggerY + 0.106 * S, 0.068 * S],
        [0, triggerY + 0.080 * S, 0.056 * S]
    ];
    const triggerGeo = makeTaperedTube(triggerPts, [
        0.0075 * S, 0.0070 * S, 0.0066 * S, 0.0064 * S,
        0.0062 * S, 0.0060 * S, 0.0058 * S, 0.0055 * S
    ], 22, 8, { profile: 'round', capEnds: true });
    reedPivot.add(markNamedPart(makeMesh('harp_reed_trigger', triggerGeo, matReed)));

    const tipBead = makeMesh('harp_reed_tip_bead', new THREE.SphereGeometry(0.018 * S, 12, 10), matBrass);
    tipBead.position.set(0, triggerY + 0.080 * S, 0.056 * S);
    reedPivot.add(tipBead);

    // ---- 6. Optional Skinned Woven Lanyard & Silk Tassel (Asymmetric Accent) ----
    if (hasTassel) {
        const ringX = L.bowHalfW * 0.88;
        const ringY = L.bowBotY + L.bowHalfW * 0.40;
        const eyeletGeo = new THREE.TorusGeometry(0.028 * S, 0.007 * S, 8, 16);
        const eyelet = makeMesh('harp_lanyard_eyelet', eyeletGeo, matBrass);
        eyelet.position.set(ringX + 0.018 * S, ringY, 0);
        eyelet.rotation.y = Math.PI * 0.18;
        animGroup.add(eyelet);
        eyeletGeo.dispose();

        const tasselPivot = markNamedPart(mountPivotAtLocal('tassel_pivot', animGroup, [ringX + 0.036 * S, ringY - 0.014 * S, 0], {
            role: 'cloth_chain', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-28, 28], z: [-28, 28] }
        }));

        const cordPts = [
            [0, 0.010 * S, 0],
            [0.034 * S, -0.048 * S, 0.010 * S],
            [0.054 * S, -0.118 * S, 0.016 * S],
            [0.062 * S, -0.188 * S, 0.012 * S]
        ];
        const tasselRig = makeSkinnedTube('harp_tassel_cord', cordPts, 0.009 * S, matVelvet, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, tubularSeg: 14, radialSeg: 8
        });

        const beadGeo = makeLatheProfile([
            [0, -0.022 * S], [0.014 * S, -0.020 * S], [0.026 * S, -0.006 * S],
            [0.026 * S, 0.008 * S], [0.014 * S, 0.020 * S], [0, 0.022 * S]
        ], 12);
        const toggleBead = makeMesh('tassel_wood_bead', beadGeo, matWood);
        toggleBead.position.set(tasselRig.tipLocalPos[0], tasselRig.tipLocalPos[1] + 0.020 * S, tasselRig.tipLocalPos[2]);
        tasselRig.tipBone.add(toggleBead);

        const skirtGeo = makeLatheProfile([
            [0, -0.088 * S], [0.032 * S, -0.086 * S], [0.026 * S, -0.040 * S],
            [0.016 * S, -0.008 * S], [0.018 * S, 0.006 * S], [0, 0.008 * S]
        ], 14);
        const tasselSkirt = makeMesh('tassel_silk_skirt', skirtGeo, matVelvet);
        tasselSkirt.position.set(tasselRig.tipLocalPos[0], tasselRig.tipLocalPos[1] - 0.004 * S, tasselRig.tipLocalPos[2]);
        tasselRig.tipBone.add(tasselSkirt);

        const ferruleGeo = makeLatheProfile([
            [0, -0.012 * S], [0.019 * S, -0.012 * S], [0.019 * S, 0.008 * S], [0, 0.008 * S]
        ], 12);
        const ferrule = makeMesh('tassel_brass_ferrule', ferruleGeo, matBrass);
        ferrule.position.set(tasselRig.tipLocalPos[0], tasselRig.tipLocalPos[1] - 0.002 * S, tasselRig.tipLocalPos[2]);
        tasselRig.tipBone.add(ferrule);
    }

    // ---- 7. Optional Orbiting Harmonic Resonance Ring ----
    if (hasAcousticRing) {
        const ringY = L.bowCenterY + 0.30 * S;
        const rRing = L.bowHalfW + 0.16 * S;
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, ringY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.9 }
        }));

        const ringTilt = new THREE.Group();
        ringTilt.name = 'harmonic_ring_tilt';
        ringTilt.rotation.set(0.36, 0, -0.22);
        ringPivot.add(ringTilt);

        const ringGeo = new THREE.TorusGeometry(rRing, 0.012 * S, 8, 32);
        const ringMesh = makeMesh('harp_harmonic_ring', ringGeo, matBrass);
        ringMesh.rotation.x = Math.PI * 0.5;
        ringTilt.add(ringMesh);
        ringGeo.dispose();

        const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2;
            const node = makeMesh(`harmonic_node_${i + 1}`, nodeGeo, matGlow, false);
            node.position.set(Math.cos(ang) * rRing, 0, Math.sin(ang) * rRing);
            ringTilt.add(node);
        }
        nodeGeo.dispose();
    }

    // ---- 8. Standard Sockets & Colliders ----
    addSocket('label_anchor', animGroup, [0, L.armTopY + 0.18 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('grip', animGroup, [0, L.bowCenterY, 0], [0, 0, 0], { provides: 'tool' });

    addAutoCollider(animGroup, { name: 'col_mouth_harp_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(plinth, { name: 'col_mouth_harp_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}