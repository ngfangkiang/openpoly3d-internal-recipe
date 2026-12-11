// Asset: vinyl_crow | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Description: A stylized, plump vinyl chibi crow with high-gloss eyes, thick beveled beak, and a 3-stage wing plumage.

export const meta = {
    id: 'vinyl_crow',
    name: 'Vinyl Chibi Crow',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 0.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'perching'],
    sceneTags: ['avian', 'crow', 'bird', 'creature', 'vinyl_chibi', 'mystic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_shadow', options: ['obsidian_shadow', 'royal_albino', 'arcane_indigo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyPlumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.1 },
        wingSpan: { type: 'number', group: 'proportion', default: 0.85, min: 0.70, max: 1.10, step: 0.05 },
        beakStyle: { type: 'select', group: 'structure', default: 'heavy_curved', options: ['heavy_curved', 'straight_sharp'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Shadow Crow', values: { colorway: 'obsidian_shadow', accentColor: '', bodyPlumpness: 1.0, wingSpan: 0.85, beakStyle: 'heavy_curved', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Baby Fledgling', values: { colorway: 'royal_albino', accentColor: '', bodyPlumpness: 0.8, wingSpan: 0.70, beakStyle: 'straight_sharp', nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Elder Raven Lord', values: { colorway: 'arcane_indigo', accentColor: '', bodyPlumpness: 1.2, wingSpan: 1.10, beakStyle: 'heavy_curved', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Spectral Crow Hunt', values: { colorway: 'obsidian_shadow', accentColor: '#00E5FF', bodyPlumpness: 1.0, wingSpan: 0.90, beakStyle: 'heavy_curved', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Royal Messenger', values: { colorway: 'royal_albino', accentColor: '#FF9E2C', bodyPlumpness: 0.95, wingSpan: 0.95, beakStyle: 'heavy_curved', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'golden_aegis_wings', 'golden_mochi_shiba', 'golden_arcane_vortex_rune'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildCreatureTail, makeTaperedTube, makeRoundedBox, makeFaceted,
        makeBackMountWingChain, buildAvianWingPlumage,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_shadow', 'royal_albino', 'arcane_indigo'], 'obsidian_shadow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyPlumpness = clamp(options.bodyPlumpness, 0.8, 1.2, 1.0);
    const wingSpan = clamp(options.wingSpan, 0.70, 1.10, 0.85);
    const beakStyle = pick(options.beakStyle, ['heavy_curved', 'straight_sharp'], 'heavy_curved');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyPlumpness, wingSpan, beakStyle, nightMode, scale: S });

    const PALETTES = {
        obsidian_shadow: { body: '#1A1C20', feather: '#2C3036', beak: '#121315', eye: '#FF8A80', glow: '#00E5FF' },
        royal_albino: { body: '#EEF5FB', feather: '#D6E2ED', beak: '#FFF6E5', eye: '#C93B4B', glow: '#FF9E2C' },
        arcane_indigo: { body: '#1A152E', feather: '#352E54', beak: '#211D36', eye: '#00E5FF', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_shadow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: 0.38 * bodyPlumpness * S,
        halfL: 0.19 * bodyPlumpness * S,
        chestRx: 0.14 * bodyPlumpness * S,
        chestRy: 0.16 * bodyPlumpness * S,
        headLen: 0.18 * S,
        wingSpan: wingSpan * S,
        tailLen: 0.28 * S
    });

    const matBody = makeMat('mat_crow_body', 'organic_skin', { color: pal.body, roughness: 0.42, metalness: 0.04, microKind: 'scales' });
    const matFeathers = makeMat('mat_crow_feathers', 'cloth_accent', { color: pal.feather, roughness: 0.65, metalness: 0.02, microKind: 'cloth' });
    const matBeak = makeMat('mat_crow_beak', 'secondary_trim', { color: pal.beak, roughness: 0.25, metalness: 0.08 });
    const matGlow = makeMat('mat_crow_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.8 : 0.2,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.2, nightEmissive: glowHex, nightEmissiveIntensity: 1.8, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_shadow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crow_body) matByName.mat_crow_body.color.set(p.body);
        if (matByName.mat_crow_feathers) matByName.mat_crow_feathers.color.set(p.feather);
        if (matByName.mat_crow_beak) matByName.mat_crow_beak.color.set(p.beak);
        if (matByName.mat_crow_glow) {
            matByName.mat_crow_glow.color.set(g);
            setDayEmissive(matByName.mat_crow_glow, g, 0.2);
            setNightEmissive(matByName.mat_crow_glow, g, 1.8);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 15], y: [-30, 30], z: [-20, 20] }
    }));

    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.24, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.75, 0.55, 0.02 * S, { dorsalRidge: 0.04, sternalKeel: 0.08 });
    const torsoMesh = makeMesh('crow_torso', torsoSpec.makeTorsoGeo(), matBody);
    bodyOffset.add(torsoMesh);

    const neckPivot = makeBonePivot('neck_pivot', bodyOffset, [0, 0.02 * S, L.halfL - 0.02 * S], {
        role: 'neck_base', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-30, 30] }
    });
    
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.06 * S, 0.05 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-15, 15] }
    }));

    const headSpec = { headProfile: 'avian_raptor', headLen: L.headLen, craniumW: 0.12 * S, craniumH: 0.11 * S, snoutW: 0.05 * S, snoutH: 0.05 * S, snoutDrop: 0.02 * S };
    const headMesh = markNamedPart(makeMesh('crow_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matBody, primary: matBeak, trim: matFeathers }, {
        archetypeRole: 'avian_raptor', irisColor: glowHex, pupilShape: 'round', eyeRadius: 0.016 * S
    });

    const beakLen = 0.09 * S;
    const beakOffsetZ = headSpec.headLen * 0.72;
    const beakCurvePoints = beakStyle === 'heavy_curved' 
        ? [[0, 0, 0], [0, -0.008 * S, beakLen * 0.4], [0, -0.025 * S, beakLen]]
        : [[0, 0, 0], [0, -0.002 * S, beakLen * 0.5], [0, -0.006 * S, beakLen]];

    const beakUpperGeo = makeTaperedTube(
        beakCurvePoints.map(p => [p[0], p[1] + 0.008 * S, p[2]]),
        [0.025 * S, 0.018 * S, 0.004 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 1, 0] }
    );
    const beakUpper = makeMesh('crow_beak_upper', beakUpperGeo, matBeak);
    beakUpper.position.set(0, -0.005 * S, beakOffsetZ);
    headPivot.add(beakUpper);
    beakUpperGeo.dispose();

    const beakLowerGeo = makeTaperedTube(
        [[0, -0.014 * S, 0], [0, -0.018 * S, beakLen * 0.45], [0, -0.028 * S, beakLen * 0.9]],
        [0.018 * S, 0.012 * S, 0.002 * S], 8, 6, { profile: 'd_trim', normalHint: [0, -1, 0] }
    );
    const beakLower = makeMesh('crow_beak_lower', beakLowerGeo, matBeak);
    beakLower.position.set(0, -0.005 * S, beakOffsetZ);
    headPivot.add(beakLower);
    beakLowerGeo.dispose();

    const legSpreadX = 0.06 * S;
    const legY = -0.04 * S;
    const legZ = -0.05 * S;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hipPivot = mountPivotAtLocal(`leg_${side}_pivot`, bodyPivot, [sgn * legSpreadX, legY, legZ], {
            role: 'leg_hip', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-35, 35], y: [-20, 20] }
        });

        const thighGeo = makeTaperedTube([[0, 0, 0], [0, -0.05 * S, -0.02 * S]], [0.022 * S, 0.014 * S], 8, 6);
        const thigh = makeMesh(`crow_thigh_${side}`, thighGeo, matBody);
        hipPivot.add(thigh);
        thighGeo.dispose();

        const shinPivot = mountPivotAtLocal(`shin_${side}_pivot`, hipPivot, [0, -0.05 * S, -0.02 * S], {
            role: 'leg_knee', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 10] }
        });

        const tarsusGeo = makeTaperedTube([[0, 0, 0], [0, -0.06 * S, 0.02 * S]], [0.010 * S, 0.007 * S], 8, 6, { profile: 'round' });
        const tarsus = makeMesh(`crow_tarsus_${side}`, tarsusGeo, matBeak);
        shinPivot.add(tarsus);
        tarsusGeo.dispose();

        const footPivot = mountPivotAtLocal(`foot_${side}_pivot`, shinPivot, [0, -0.06 * S, 0.02 * S], {
            role: 'leg_ankle', order: 'YXZ', axes: ['x'], limitsDeg: { x: [-20, 30] }
        });

        for (const idx of [0, 1, 2]) {
            const angle = (idx - 1) * 0.28; 
            const toeLen = 0.032 * S;
            const toeGeo = makeTaperedTube(
                [[0, 0, 0], [Math.sin(angle) * toeLen, -0.004 * S, Math.cos(angle) * toeLen]],
                [0.006 * S, 0.003 * S], 6, 4
            );
            const toe = makeMesh(`crow_toe_${side}_f${idx}`, toeGeo, matBeak);
            footPivot.add(toe);
            toeGeo.dispose();
        }

        const backToeGeo = makeTaperedTube([[0, 0, 0], [0, -0.002 * S, -0.022 * S]], [0.006 * S, 0.003 * S], 6, 4);
        const backToe = makeMesh(`crow_toe_${side}_b`, backToeGeo, matBeak);
        footPivot.add(backToe);
        backToeGeo.dispose();
    }

    const wingL = makeBackMountWingChain('l', bodyOffset, {
        space: 'creature_body', wingType: 'avian', scale: S,
        humerusLength: 0.14 * S, radiusLength: 0.16 * S, manusLength: 0.14 * S,
        scapulaPos: [0.07 * S, 0.04 * S, 0.02 * S], foldAmount: 0.35
    });
    const wingR = makeBackMountWingChain('r', bodyOffset, {
        space: 'creature_body', wingType: 'avian', scale: S,
        humerusLength: 0.14 * S, radiusLength: 0.16 * S, manusLength: 0.14 * S,
        scapulaPos: [-0.07 * S, 0.04 * S, 0.02 * S], foldAmount: 0.35
    });

    markNamedPart(wingL.shoulderPivot);
    markNamedPart(wingR.shoulderPivot);

    buildAvianWingPlumage(wingL, { primary: matFeathers, covert: matFeathers, secondary: matFeathers, tip: matFeathers }, { scale: S, style: 'avian_organic' });
    buildAvianWingPlumage(wingR, { primary: matFeathers, covert: matFeathers, secondary: matFeathers, tip: matFeathers }, { scale: S, style: 'avian_organic' });

    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matBody, {
        scale: S, style: 'terrestrial', name: 'crow_tail',
        length: L.tailLen, rBase: 0.04 * S, rMid: 0.025 * S, rTip: 0.012 * S, boneCount: 3, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-20, 20] } });
    }

    const fanCount = 5;
    const fanWidth = 0.06 * S;
    const fanLen = L.tailLen * 1.05;
    for (let i = 0; i < fanCount; i++) {
        const theta = (i - (fanCount - 1) * 0.5) * 0.15;
        const fGeo = makeRoundedBox(fanWidth, 0.003 * S, fanLen, 0.001 * S, { smoothness: 2 });
        const fMesh = makeMesh(`crow_tail_feather_${i}`, fGeo, matFeathers);
        fMesh.position.set(0, 0, fanLen * 0.45);
        fMesh.rotation.y = theta;
        tailRes.tipBone.add(fMesh);
    }

    addSocket('head_top', headPivot, [0, 0.08 * S, 0.01 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, [0, -0.015 * S, beakOffsetZ + beakLen * 0.5], [0, 0, 0], { accepts: ['vfx_breath'] });
    
    addAutoCollider(animGroup, { name: 'col_crow_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'creature' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: { wingSpan: Number(L.wingSpan.toFixed(4)) }
    });
}