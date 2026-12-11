// Asset: rattlesnake | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Coiled vinyl-chibi Diamondback Rattlesnake with skinned S-curve strike neck,
// articulated viper jaw & fangs, and upright segmented keratin rattle tail.

export const meta = {
    id: 'rattlesnake',
    name: 'Diamondback Rattlesnake',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'ground', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['serpentine_strike', 'rattle_warning', 'venom_bite'],
    sceneTags: ['snake', 'rattlesnake', 'reptile', 'desert', 'wildlife', 'vinyl_chibi'],
    region: ['arid_desert', 'wild_west'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'diamondback_sand', options: ['diamondback_sand', 'emerald_viper', 'obsidian_ember'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilRadius: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.44, step: 0.02 },
        rattleSegments: { type: 'number', group: 'structure', default: 6, min: 3, max: 8, step: 1 },
        hasDesertCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Diamondback Sentinel',
            values: { colorway: 'diamondback_sand', accentColor: '', coilRadius: 0.36, rattleSegments: 6, hasDesertCrest: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Sidewinder',
            values: { colorway: 'diamondback_sand', accentColor: '', coilRadius: 0.28, rattleSegments: 3, hasDesertCrest: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Elder Timber Viper',
            values: { colorway: 'obsidian_ember', accentColor: '', coilRadius: 0.44, rattleSegments: 8, hasDesertCrest: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Nocturnal Heat-Seeker',
            values: { colorway: 'obsidian_ember', accentColor: '#FF9E2C', coilRadius: 0.38, rattleSegments: 6, hasDesertCrest: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Emerald Bushmaster',
            values: { colorway: 'emerald_viper', accentColor: '#00E5FF', coilRadius: 0.34, rattleSegments: 5, hasDesertCrest: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['desert_scorpion', 'horned_lizard', 'coyote_scout', 'saguaro_cactus'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot,
        makeTaperedTube, makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
        makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        makeSkinnedTube, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['diamondback_sand', 'emerald_viper', 'obsidian_ember'], 'diamondback_sand');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilRadius = clamp(options.coilRadius, 0.28, 0.44, 0.36);
    const rattleSegments = clampInt(options.rattleSegments, 3, 8, 6);
    const hasDesertCrest = options.hasDesertCrest !== undefined ? Boolean(options.hasDesertCrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coilRadius, rattleSegments, hasDesertCrest, nightMode, scale: S });

    const PALETTES = {
        diamondback_sand: {
            body: '#C69F68', diamond: '#5C3A21', diamondInner: '#E4C796',
            belly: '#F4E6C8', rattle: '#C9B28B', bandDark: '#2F2722',
            fang: '#FFF8EA', tongue: '#C93B4B', glow: '#FF9E2C'
        },
        emerald_viper: {
            body: '#3E8A58', diamond: '#1D4730', diamondInner: '#8ED19E',
            belly: '#DCEFD8', rattle: '#BFA980', bandDark: '#1A2D24',
            fang: '#FFF8EA', tongue: '#D93B52', glow: '#00E5FF'
        },
        obsidian_ember: {
            body: '#3C3A42', diamond: '#1F1D24', diamondInner: '#A85432',
            belly: '#9E8E82', rattle: '#A89478', bandDark: '#17151A',
            fang: '#FFF4E2', tongue: '#E04242', glow: '#FF6B2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.diamondback_sand;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rCoil: coilRadius * S,
        rBody: 0.088 * S,
        rNeckBase: 0.068 * S,
        rNeckTip: 0.044 * S,
        neckHeight: 0.36 * S,
        headLen: 0.24 * S,
        headW: 0.195 * S,
        headH: 0.125 * S,
        tailLen: 0.30 * S,
        rTailBase: 0.056 * S,
        rTailTip: 0.022 * S,
        rRattleBase: 0.028 * S,
        rattleStepY: 0.022 * S,
        rattleSegments,
        hasDesertCrest
    });

    const matBody = makeMat('mat_snake_body', 'organic_skin', {
        color: pal.body, roughness: 0.44, metalness: 0.04, microKind: 'scales'
    });
    const matDiamond = makeMat('mat_snake_diamond', 'secondary_trim', {
        color: pal.diamond, roughness: 0.56, metalness: 0.02, microKind: 'scales'
    });
    const matDiamondInner = makeMat('mat_snake_diamond_inner', 'secondary_trim', {
        color: pal.diamondInner, roughness: 0.48, metalness: 0.02, microKind: 'scales'
    });
    const matBelly = makeMat('mat_snake_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.52, metalness: 0.02
    });
    const matRattle = makeMat('mat_snake_rattle', 'stone_mineral', {
        color: pal.rattle, roughness: 0.74, metalness: 0.02, microKind: 'horn_bone'
    });
    const matBandDark = makeMat('mat_snake_band_dark', 'secondary_trim', {
        color: pal.bandDark, roughness: 0.64, metalness: 0.03
    });
    const matFang = makeMat('mat_snake_fang', 'metal_hardware', {
        color: pal.fang, roughness: 0.16, metalness: 0.12
    });
    const matTongue = makeMat('mat_snake_tongue', 'cloth_accent', {
        color: pal.tongue, roughness: 0.34, metalness: 0.04
    });
    const matGlow = makeMat('mat_snake_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.diamondback_sand;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_snake_body) matByName.mat_snake_body.color.set(p.body);
        if (matByName.mat_snake_diamond) matByName.mat_snake_diamond.color.set(p.diamond);
        if (matByName.mat_snake_diamond_inner) matByName.mat_snake_diamond_inner.color.set(p.diamondInner);
        if (matByName.mat_snake_belly) matByName.mat_snake_belly.color.set(p.belly);
        if (matByName.mat_snake_rattle) matByName.mat_snake_rattle.color.set(p.rattle);
        if (matByName.mat_snake_band_dark) matByName.mat_snake_band_dark.color.set(p.bandDark);
        if (matByName.mat_snake_fang) matByName.mat_snake_fang.color.set(p.fang);
        if (matByName.mat_snake_tongue) matByName.mat_snake_tongue.color.set(p.tongue);
        if (matByName.mat_snake_glow) {
            matByName.mat_snake_glow.color.set(g);
            setDayEmissive(matByName.mat_snake_glow, g, 0.25);
            setNightEmissive(matByName.mat_snake_glow, g, 1.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 12], y: [-30, 30], z: [-12, 12] }
    }));

    // Coiled spiral body evaluation: u=0 (outer rear-right tail root) -> u=1 (inner elevated strike-neck base)
    const evalCoil = (u) => {
        const ang = -Math.PI * 0.72 + u * Math.PI * 2.55;
        const rad = L.rCoil * (1.0 - 0.56 * u);
        const tierLift = u < 0.55 ? 0 : Math.pow((u - 0.55) / 0.45, 1.35) * (L.rBody * 1.18);
        const y = L.rBody * 0.86 + tierLift;
        const x = Math.cos(ang) * rad;
        const z = Math.sin(ang) * rad;
        const r = L.rTailBase + (L.rBody - L.rTailBase) * Math.sin(Math.min(1, u * 1.15) * Math.PI * 0.5) * (1.0 - 0.22 * Math.max(0, u - 0.65) / 0.35);
        return { pos: [x, y, z], ang, rad, r };
    };

    const coilPts = [];
    const coilRadii = [];
    const coilSamples = 28;
    for (let i = 0; i <= coilSamples; i++) {
        const c = evalCoil(i / coilSamples);
        coilPts.push(c.pos);
        coilRadii.push(c.r);
    }

    const coilGeo = makeTaperedTube(coilPts, coilRadii, 44, 12, { profile: 'round', capEnds: true });
    bodyPivot.add(markNamedPart(makeMesh('rattlesnake_coil_body', coilGeo, matBody)));
    coilGeo.dispose();

    // Sculpted dorsal diamondback saddles + warm inner lozenges along the coiled spine
    const diamondPtsOuter = [
        [0, 0.042 * S], [0.036 * S, 0], [0, -0.042 * S], [-0.036 * S, 0]
    ];
    const diamondPtsInner = [
        [0, 0.022 * S], [0.019 * S, 0], [0, -0.022 * S], [-0.019 * S, 0]
    ];
    const diamondCount = 12;
    for (let i = 0; i < diamondCount; i++) {
        const u = 0.08 + (i / (diamondCount - 1)) * 0.82;
        const c0 = evalCoil(u);
        const c1 = evalCoil(Math.min(1, u + 0.02));
        const yaw = Math.atan2(c1.pos[0] - c0.pos[0], c1.pos[2] - c0.pos[2]);
        const scaleD = 0.78 + 0.26 * Math.sin(u * Math.PI);

        const dOuterGeo = makeBeveledExtrude(diamondPtsOuter, 0.014 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 2 });
        const dOuter = makeMesh(`coil_diamond_outer_${i}`, dOuterGeo, matDiamond);
        dOuter.position.set(c0.pos[0], c0.pos[1] + c0.r * 0.86, c0.pos[2]);
        dOuter.rotation.set(0, yaw, 0);
        dOuter.scale.set(scaleD, 1, scaleD);
        bodyPivot.add(dOuter);
        dOuterGeo.dispose();

        const dInnerGeo = makeBeveledExtrude(diamondPtsInner, 0.010 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 2 });
        const dInner = makeMesh(`coil_diamond_inner_${i}`, dInnerGeo, matDiamondInner);
        dInner.position.set(c0.pos[0], c0.pos[1] + c0.r * 0.86 + 0.008 * S, c0.pos[2]);
        dInner.rotation.set(0, yaw, 0);
        dInner.scale.set(scaleD, 1, scaleD);
        bodyPivot.add(dInner);
        dInnerGeo.dispose();
    }

    // Overlapping cream ventral scute ribs around outer coil perimeter for crisp countershading
    const scuteCount = 10;
    for (let i = 0; i < scuteCount; i++) {
        const u = 0.06 + (i / (scuteCount - 1)) * 0.56;
        const c = evalCoil(u);
        const radialOutX = Math.cos(c.ang);
        const radialOutZ = Math.sin(c.ang);
        const scuteGeo = makeRoundedBox(c.r * 0.56, c.r * 0.62, c.r * 0.92, 0.008 * S, 2);
        const scute = makeMesh(`coil_ventral_scute_${i}`, scuteGeo, matBelly);
        scute.position.set(
            c.pos[0] + radialOutX * (c.r * 0.64),
            c.pos[1] - c.r * 0.34,
            c.pos[2] + radialOutZ * (c.r * 0.64)
        );
        scute.rotation.set(0, Math.atan2(radialOutX, radialOutZ), 0);
        bodyPivot.add(scute);
        scuteGeo.dispose();
    }

    // Hero Asymmetry: desert sandstone pebble nested snugly against the outer left-front coil base
    if (hasDesertCrest) {
        const rockGeo = makeSmoothBlob(0.065 * S, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 2.4, scaleX: 1.35, scaleY: 0.68, scaleZ: 1.05, seed: 17 });
        const rockMesh = makeMesh('desert_pebble_accent', rockGeo, matRattle);
        rockMesh.position.set(L.rCoil * 0.96, 0.042 * S, L.rCoil * 0.42);
        rockMesh.rotation.set(0.08, 0.45, -0.06);
        bodyPivot.add(rockMesh);
        rockGeo.dispose();
    }

    // Articulated S-curve strike neck anchored inside the inner coil end
    const neckAnchor = evalCoil(0.96);
    const neckPivot = markNamedPart(makeBonePivot('neck_pivot', bodyPivot, neckAnchor.pos, {
        role: 'neck_strike', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-45, 45], z: [-22, 22] }
    }));

    const neckPts = [
        [0, -0.022 * S, -0.015 * S],
        [-neckAnchor.pos[0] * 0.35 + 0.045 * S, L.neckHeight * 0.34, -0.04 * S],
        [-neckAnchor.pos[0] * 0.78 - 0.025 * S, L.neckHeight * 0.72, -0.02 * S],
        [-neckAnchor.pos[0], L.neckHeight, 0.095 * S]
    ];
    const neckRadii = [L.rNeckBase * 1.04, L.rNeckBase * 0.92, L.rNeckBase * 0.76, L.rNeckTip];
    const neckRig = makeSkinnedTube('rattlesnake_neck', neckPts, neckRadii, matBody, {
        boneCount: 3, bonePrefix: 'neck', parent: neckPivot, tubularSeg: 18, radialSeg: 12
    });
    for (const b of neckRig.bones) {
        registerJoint(b, { role: 'neck_flex', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-24, 24], y: [-30, 30] } });
    }

    // Neck throat scutes + dorsal diamonds bound to neck bones[0..1]
    for (let i = 0; i < 2; i++) {
        const bone = neckRig.bones[i];
        const rSeg = L.rNeckBase * (0.90 - i * 0.14);
        const throatGeo = makeRoundedBox(rSeg * 1.25, 0.048 * S, rSeg * 0.68, 0.008 * S, 2);
        const throat = makeMesh(`neck_throat_scute_${i}`, throatGeo, matBelly);
        throat.position.set(0, 0.028 * S, rSeg * 0.62);
        bone.add(throat);
        throatGeo.dispose();

        const neckDiaGeo = makeBeveledExtrude(diamondPtsOuter, 0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 });
        const neckDia = makeMesh(`neck_dorsal_diamond_${i}`, neckDiaGeo, matDiamond);
        neckDia.position.set(0, 0.032 * S, -rSeg * 0.86);
        neckDia.scale.set(0.76, 0.86, 1);
        bone.add(neckDia);
        neckDiaGeo.dispose();
    }

    // Triangular pit-viper head mounted on neckRig.tipBone
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRig.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 30], y: [-40, 40], z: [-18, 18] }
    }));

    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: L.headW,
        craniumH: L.headH,
        snoutW: L.headW * 0.54,
        snoutH: L.headH * 0.52,
        snoutDrop: 0.012 * S,
        browRidge: 0.024 * S,
        orbitIndent: 0.015 * S,
        cheekboneFlare: 0.048 * S
    };
    const headMesh = markNamedPart(makeMesh('rattlesnake_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(
        headSpec,
        headMesh,
        headPivot,
        {
            skin: matBody, primary: matBody, trim: matDiamond,
            horn: matFang, nostril: matBandDark, trimDark: matBandDark,
            gum: matTongue, teeth: matFang, tongue: matTongue
        },
        {
            archetypeRole: 'draconic',
            irisColor: glowHex,
            pupilShape: 'slit',
            hasArticulatedJaw: true,
            jawOpenRatio: 0.18,
            fangPairs: 1
        }
    );

    // Crown diamond crest scale flush on forehead
    const crownPt = evalCreatureHeadPoint(headSpec, 0.36, 0, 0.004 * S);
    const crownGeo = makeBeveledExtrude(diamondPtsOuter, 0.010 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 2 });
    const crownMesh = makeMesh('head_crown_diamond', crownGeo, matDiamond);
    crownMesh.position.set(crownPt[0], crownPt[1], crownPt[2]);
    crownMesh.scale.set(0.82, 1, 1.05);
    headPivot.add(crownMesh);
    crownGeo.dispose();

    // Heat-sensing loreal pits (pit viper signature between eye and nostril)
    for (const sgn of [-1, 1]) {
        const pitPt = evalCreatureHeadPoint(headSpec, 0.68, sgn * 48, -0.002 * S);
        const pitGeo = makeSmoothBlob(0.010 * S, { wSeg: 8, hSeg: 6, amp: 0.04 });
        const pitMesh = makeMesh(`viper_heat_pit_${sgn > 0 ? 'l' : 'r'}`, pitGeo, matGlow, false);
        pitMesh.position.set(pitPt[0], pitPt[1], pitPt[2]);
        headPivot.add(pitMesh);
        pitGeo.dispose();
    }

    if (hasDesertCrest) {
        // Swept supraocular desert brow horns (right horn slightly shorter for asymmetric character)
        for (const sgn of [-1, 1]) {
            const browPt = evalCreatureHeadPoint(headSpec, 0.38, sgn * 36, -0.004 * S);
            const hornScale = sgn > 0 ? 1.0 : 0.82;
            const hornGeo = makeTaperedTube(
                [
                    [0, -0.006 * S, 0],
                    [sgn * 0.018 * S, 0.026 * S * hornScale, -0.014 * S],
                    [sgn * 0.028 * S, 0.044 * S * hornScale, -0.036 * S]
                ],
                [0.013 * S, 0.008 * S, 0.002 * S],
                8, 6, { capEnds: true }
            );
            const horn = makeMesh(`viper_brow_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matRattle);
            horn.position.set(browPt[0], browPt[1], browPt[2]);
            headPivot.add(horn);
            hornGeo.dispose();
        }

        // Extended curved hollow venom fangs + glowing venom droplet tips
        for (const sgn of [-1, 1]) {
            const fangX = sgn * (L.headW * 0.16);
            const fangY = -L.headH * 0.16;
            const fangZ = L.headLen * 0.58;
            const fangGeo = makeTaperedTube(
                [
                    [0, 0.012 * S, 0],
                    [0, -0.018 * S, 0.008 * S],
                    [0, -0.042 * S, -0.003 * S]
                ],
                [0.008 * S, 0.005 * S, 0.0015 * S],
                8, 6, { capEnds: true }
            );
            const fang = makeMesh(`viper_venom_fang_${sgn > 0 ? 'l' : 'r'}`, fangGeo, matFang);
            fang.position.set(fangX, fangY, fangZ);
            headPivot.add(fang);
            fangGeo.dispose();

            const dropGeo = makeSmoothBlob(0.006 * S, { wSeg: 6, hSeg: 6, amp: 0.05 });
            const drop = makeMesh(`viper_venom_bead_${sgn > 0 ? 'l' : 'r'}`, dropGeo, matGlow, false);
            drop.position.set(fangX, fangY - 0.040 * S, fangZ - 0.002 * S);
            headPivot.add(drop);
            dropGeo.dispose();
        }

        // Flicking forked crimson tongue emerging from jaw floor
        const jawParent = face?.jawHost || headPivot;
        const tongueBaseGeo = makeTaperedTube(
            [[0, -0.010 * S, L.headLen * 0.34], [0, -0.016 * S, L.headLen * 0.72], [0, -0.024 * S, L.headLen * 0.94]],
            [0.007 * S, 0.005 * S, 0.004 * S], 8, 6
        );
        jawParent.add(makeMesh('viper_tongue_stem', tongueBaseGeo, matTongue));
        tongueBaseGeo.dispose();

        for (const sgn of [-1, 1]) {
            const forkGeo = makeTaperedTube(
                [[0, -0.024 * S, L.headLen * 0.92], [sgn * 0.016 * S, -0.028 * S, L.headLen * 1.06], [sgn * 0.024 * S, -0.032 * S, L.headLen * 1.14]],
                [0.0038 * S, 0.0025 * S, 0.0012 * S], 6, 5
            );
            jawParent.add(makeMesh(`viper_tongue_fork_${sgn > 0 ? 'l' : 'r'}`, forkGeo, matTongue));
            forkGeo.dispose();
        }
    }

    // Articulated upright rattle tail anchored into the outer coil start (rear-right -X, -Z)
    const tailAnchor = evalCoil(0.02);
    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, tailAnchor.pos, {
        role: 'tail_rattle_base', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-30, 30] }
    }));

    const tailPts = [
        [0.020 * S, -0.012 * S, 0.016 * S],
        [-0.055 * S, 0.045 * S, -0.045 * S],
        [-0.088 * S, L.tailLen * 0.56, -0.055 * S],
        [-0.088 * S, L.tailLen, -0.055 * S]
    ];
    const tailRadii = [L.rTailBase, L.rTailBase * 0.80, L.rTailBase * 0.56, L.rTailTip];
    const tailRig = makeSkinnedTube('rattlesnake_tail_stalk', tailPts, tailRadii, matBody, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 14, radialSeg: 10
    });
    for (const b of tailRig.bones) {
        registerJoint(b, { role: 'tail_shake', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-22, 22], z: [-28, 28] } });
    }

    // Classic Western Diamondback alternating dark pre-rattle tail bands
    for (let i = 0; i < 3; i++) {
        const bone = tailRig.bones[Math.min(i, tailRig.bones.length - 1)];
        const rBand = L.rTailBase * (0.74 - i * 0.16);
        const bandGeo = makeLatheProfile(
            [
                [0, -0.011 * S], [rBand * 0.98, -0.011 * S],
                [rBand * 1.06, 0], [rBand * 0.98, 0.011 * S], [0, 0.011 * S]
            ],
            12
        );
        const band = makeMesh(`tail_dark_band_${i}`, bandGeo, matBandDark);
        band.position.set(0, 0.014 * S + (i === 2 ? 0.022 * S : 0), 0);
        bone.add(band);
        bandGeo.dispose();
    }

    // Interlocking segmented keratin rattle beads mounted on tailRig.tipBone
    let curRattleY = -0.008 * S;
    for (let i = 0; i < L.rattleSegments; i++) {
        const t = i / Math.max(1, L.rattleSegments - 1);
        const rBead = L.rRattleBase * (1.0 - 0.44 * t);
        const hBead = L.rattleStepY * (1.06 - 0.18 * t);
        const beadGeo = makeLatheProfile(
            [
                [0, 0],
                [rBead * 0.72, 0.002 * S],
                [rBead * 1.04, hBead * 0.36],
                [rBead * 0.88, hBead * 0.76],
                [rBead * 0.64, hBead],
                [0, hBead]
            ],
            12,
            [1.18, 1.0, 0.84]
        );
        const bead = makeMesh(`rattle_segment_${i}`, beadGeo, i % 2 === 0 ? matRattle : matDiamondInner);
        bead.position.set(0, curRattleY, 0);
        tailRig.tipBone.add(bead);
        beadGeo.dispose();
        curRattleY += hBead * 0.84;
    }

    // Terminal rounded keratin rattle button
    const rTip = L.rRattleBase * 0.44;
    const tipGeo = makeSmoothBlob(rTip, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.15, scaleY: 1.25, scaleZ: 0.85 });
    const tipMesh = makeMesh('rattle_button_tip', tipGeo, matRattle);
    tipMesh.position.set(0, curRattleY + rTip * 0.35, 0);
    tailRig.tipBone.add(tipMesh);
    tipGeo.dispose();

    // Standard strongly-bound sockets & physics colliders
    addSocket('head_top', headPivot, [0, L.headH * 0.62, L.headLen * 0.24], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.02 * S, L.headLen * 0.78], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(bodyPivot, { name: 'col_rattlesnake_coil', type: 'capsule', axis: 'y', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider(headPivot, { name: 'col_rattlesnake_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            tailLength: Number(L.tailLen.toFixed(4)),
            rCoil: Number(L.rCoil.toFixed(4))
        }
    });
}