// Asset: openpoly3d_dragonfly | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// High-grade stylized vinyl chibi multiped insect with 4 large translucent wings and compound eyes.

export const meta = {
    id: 'openpoly3d_dragonfly',
    name: 'Cyberpunk Chibi Dragonfly',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    subArchetype: null,
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 0.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'glowing_eyes'],
    sceneTags: ['insect', 'arthropod', 'cyberpunk', 'creature', 'micro', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neon_neon', options: ['neon_neon', 'forest_amber', 'crimson_rust'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.25, min: 1.00, max: 1.50, step: 0.10 },
        wingSpan: { type: 'number', group: 'proportion', default: 1.45, min: 1.10, max: 1.80, step: 0.15 },
        antennaStyle: { type: 'select', group: 'structure', default: 'short_feather', options: ['short_feather', 'cyber_wires', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Neon Skimmer', values: { colorway: 'neon_neon', accentColor: '', bodyLength: 1.25, wingSpan: 1.45, antennaStyle: 'short_feather', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Micro Glider', values: { colorway: 'forest_amber', accentColor: '', bodyLength: 1.00, wingSpan: 1.10, antennaStyle: 'none', nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Emperor', values: { colorway: 'crimson_rust', accentColor: '', bodyLength: 1.50, wingSpan: 1.80, antennaStyle: 'short_feather', nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Bioluminescent Sentry', values: { colorway: 'neon_neon', accentColor: '#00E5FF', bodyLength: 1.25, wingSpan: 1.50, antennaStyle: 'cyber_wires', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Rust Hornet', values: { colorway: 'crimson_rust', accentColor: '#FF3B6B', bodyLength: 1.35, wingSpan: 1.35, antennaStyle: 'cyber_wires', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'golden_arcane_vortex_rune', 'golden_aegis_wings', 'golden_mochi_shiba'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildCreatureFin, buildCreatureTail, makeTaperedTube, makeRoundedBox,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neon_neon', 'forest_amber', 'crimson_rust'], 'neon_neon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.00, 1.50, 1.25);
    const wingSpan = clamp(options.wingSpan, 1.10, 1.80, 1.45);
    const antennaStyle = pick(options.antennaStyle, ['short_feather', 'cyber_wires', 'none'], 'short_feather');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, wingSpan, antennaStyle, nightMode, scale: S });

    const PALETTES = {
        neon_neon: { exoskeleton: '#121620', belly: '#20293a', trim: '#23a0c0', glow: '#00FFCC' },
        forest_amber: { exoskeleton: '#2a2618', belly: '#423d2b', trim: '#cf8f2c', glow: '#FF9E2C' },
        crimson_rust: { exoskeleton: '#301815', belly: '#4c2923', trim: '#d44235', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.neon_neon;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S, len: bodyLength * S, halfL: bodyLength * 0.5 * S,
        chestRx: 0.18 * S, chestRy: 0.18 * S, headLen: 0.28 * S,
        wingW: wingSpan * 0.5 * S, tailLen: bodyLength * 0.72 * S
    });

    const matChitin = makeMat('mat_df_chitin', 'organic_skin', { color: pal.exoskeleton, roughness: 0.28, metalness: 0.25, microKind: 'panel_lines' });
    const matBelly = makeMat('mat_df_belly', 'organic_skin', { color: pal.belly, roughness: 0.45, metalness: 0.05 });
    const matTrim = makeMat('mat_df_trim', 'secondary_trim', { color: pal.trim, roughness: 0.35, metalness: 0.15 });
    const matGlow = makeMat('mat_df_glow', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.50,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.50, nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });
    const matWing = makeMat('mat_df_wing', 'glass_clear', {
        color: pal.trim, roughness: 0.10, metalness: 0.30,
        transparent: true, opacity: 0.55, depthWrite: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neon_neon;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_df_chitin) matByName.mat_df_chitin.color.set(p.exoskeleton);
        if (matByName.mat_df_belly) matByName.mat_df_belly.color.set(p.belly);
        if (matByName.mat_df_trim) matByName.mat_df_trim.color.set(p.trim);
        if (matByName.mat_df_wing) matByName.mat_df_wing.color.set(p.trim);
        if (matByName.mat_df_glow) {
            matByName.mat_df_glow.color.set(g);
            setDayEmissive(matByName.mat_df_glow, g, 0.50);
            setNightEmissive(matByName.mat_df_glow, g, 1.80);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 15], y: [-25, 25], z: [-20, 20] }
    }));
    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.85, 0.55, 0.0, { dorsalRidge: 0.05, sternalKeel: 0.04 });
    bodyPivot.add(markNamedPart(makeMesh('dragonfly_torso', torsoSpec.makeTorsoGeo(), matChitin)));

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeRoundedBox(sMid.rx * 1.5, L.len * 0.65, sMid.ry * 0.9, 0.04 * S);
    const bellyMesh = makeMesh('dragonfly_belly', bellyGeo, matBelly);
    bellyMesh.position.set(0, sMid.botY + 0.01 * S, 0);
    bodyPivot.add(bellyMesh);

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.02 * S, L.halfL - 0.01 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 30], y: [-45, 45], z: [-20, 20] }
    }));
    const headSpec = { headProfile: 'arthropod_insect', headLen: L.headLen, craniumW: 0.26 * S, craniumH: 0.22 * S, snoutW: 0.12 * S, snoutH: 0.10 * S, snoutDrop: 0.01 * S };
    const headMesh = markNamedPart(makeMesh('dragonfly_head', makeCreatureHeadLoft(headSpec), matChitin));
    headPivot.add(headMesh);
    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matChitin, primary: matTrim, trim: matTrim }, { archetypeRole: 'arthropod_insect', irisColor: glowHex });

    if (antennaStyle !== 'none') {
        for (const sgn of [-1, 1]) {
            const antPts = antennaStyle === 'short_feather' ?
                [[sgn * 0.04 * S, 0.04 * S, 0.08 * S], [sgn * 0.09 * S, 0.12 * S, 0.18 * S], [sgn * 0.12 * S, 0.16 * S, 0.26 * S]] :
                [[sgn * 0.04 * S, 0.04 * S, 0.08 * S], [sgn * 0.06 * S, 0.14 * S, 0.20 * S], [sgn * 0.04 * S, 0.24 * S, 0.28 * S]];
            const antGeo = makeTaperedTube(antPts, [0.008 * S, 0.005 * S, 0.002 * S], 6, 4);
            const antMesh = makeMesh(`dragonfly_antenna_${sgn > 0 ? 'l' : 'r'}`, antGeo, matTrim);
            headPivot.add(antMesh);
            antGeo.dispose();
        }
    }

    const wingJoints = {
        fore: { zOffset: L.halfL * 0.35, yOffset: L.chestRy * 0.8 },
        hind: { zOffset: -L.halfL * 0.15, yOffset: L.chestRy * 0.8 }
    };

    for (const key of ['fore', 'hind']) {
        const j = wingJoints[key];
        const wingL_Pivot = markNamedPart(makeBonePivot(`wing_${key}_l_pivot`, bodyPivot, [L.chestRx * 0.75, j.yOffset, j.zOffset], {
            role: 'wings', kind: 'skinned_bone', order: 'ZXY', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-20, 20], y: [-15, 15], z: [-35, 35] }
        }));
        const wingR_Pivot = markNamedPart(makeBonePivot(`wing_${key}_r_pivot`, bodyPivot, [-L.chestRx * 0.75, j.yOffset, j.zOffset], {
            role: 'wings', kind: 'skinned_bone', order: 'ZXY', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-20, 20], y: [-15, 15], z: [-35, 35] }
        }));

        const isFore = key === 'fore';
        const wLen = L.wingW * (isFore ? 1.05 : 0.88);
        const wChord = L.wingW * (isFore ? 0.22 : 0.28);

        const wingL_Geo = makeTaperedTube([[0, 0, 0], [wLen * 0.5, 0, -wChord * 0.1], [wLen, 0.02 * S, -wChord * 0.25]], [wChord * 0.12, wChord * 0.35, wChord * 0.05], 10, 4, { profile: 'ribbon', aspect: 0.05 });
        const wingR_Geo = makeTaperedTube([[0, 0, 0], [-wLen * 0.5, 0, -wChord * 0.1], [-wLen, 0.02 * S, -wChord * 0.25]], [wChord * 0.12, wChord * 0.35, wChord * 0.05], 10, 4, { profile: 'ribbon', aspect: 0.05 });

        wingL_Pivot.add(makeMesh(`dragonfly_wing_${key}_l`, wingL_Geo, matWing));
        wingR_Pivot.add(makeMesh(`dragonfly_wing_${key}_r`, wingR_Geo, matWing));
        
        wingL_Geo.dispose();
        wingR_Geo.dispose();
    }

    const legZOffsets = [L.halfL * 0.45, L.halfL * 0.10, -L.halfL * 0.25];
    for (let i = 0; i < 3; i++) {
        const zOff = legZOffsets[i];
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const legID = `leg_${i + 1}_${side}`;
            const pPt = [sgn * L.chestRx * 0.8, -L.chestRy * 0.7, zOff];
            const legPivot = markNamedPart(mountPivotAtLocal(`${legID}_pivot`, bodyPivot, pPt, {
                role: 'leg', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-35, 35], y: [-25, 25] }
            }));
            const segPts = [[0, 0, 0], [sgn * 0.08 * S, -0.10 * S, 0.01 * S], [sgn * 0.05 * S, -0.22 * S, 0.02 * S]];
            const legGeo = makeTaperedTube(segPts, [0.014 * S, 0.010 * S, 0.005 * S], 8, 4);
            legPivot.add(makeMesh(`dragonfly_${legID}`, legGeo, matChitin));
            legGeo.dispose();
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matChitin, {
        scale: S, style: 'terrestrial', name: 'dragonfly_tail',
        length: L.tailLen, rMid: 0.045 * S, rTip: 0.018 * S, boneCount: 4, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-15, 15], y: [-15, 15] } });
    }

    const clasperPts = [
        [[0, 0, 0], [0.015 * S, -0.01 * S, -0.05 * S], [0.008 * S, -0.03 * S, -0.08 * S]],
        [[0, 0, 0], [-0.015 * S, -0.01 * S, -0.05 * S], [-0.008 * S, -0.03 * S, -0.08 * S]]
    ];
    for (let k = 0; k < 2; k++) {
        const cGeo = makeTaperedTube(clasperPts[k], [0.008 * S, 0.006 * S, 0.003 * S], 6, 4);
        tailRes.tipBone.add(makeMesh(`dragonfly_clasper_${k}`, cGeo, matTrim));
        cGeo.dispose();
    }

    addSocket('head_top', headPivot, [0, 0.12 * S, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, [0, -0.03 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_dragonfly_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'creature' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: { wingSpan: Number(wingSpan.toFixed(4)), tailLength: Number(L.tailLen.toFixed(4)) }
    });
}