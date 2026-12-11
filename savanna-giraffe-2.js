// Asset: savanna_giraffe | Pack: savanna_outback | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'savanna_giraffe',
    name: 'Savanna Giraffe',
    pack: 'savanna_outback',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['mount', 'giraffe', 'savanna', 'safari', 'wildlife', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunset_spotted', options: ['sunset_spotted', 'albino_royal', 'reticulated_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        neckLength: { type: 'number', group: 'proportion', default: 1.25, min: 1.05, max: 1.45, step: 0.05 },
        hornsStyle: { type: 'number', group: 'structure', default: 1, min: 0, max: 2, step: 1 }, // 0: None, 1: Standard, 2: Royal Horns
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Savanna Giraffe', values: { colorway: 'sunset_spotted', accentColor: '', neckLength: 1.25, hornsStyle: 1, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Calf', values: { colorway: 'sunset_spotted', accentColor: '', neckLength: 1.05, hornsStyle: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Ancient Bull', values: { colorway: 'reticulated_bronze', accentColor: '', neckLength: 1.45, hornsStyle: 2, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Nebula Sentinel', values: { colorway: 'albino_royal', accentColor: '#00E5FF', neckLength: 1.30, hornsStyle: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Reticulated Wanderer', values: { colorway: 'reticulated_bronze', accentColor: '#FF9E2C', neckLength: 1.20, hornsStyle: 1, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['savanna_watering_hole', 'safari_jeep', 'tribal_shield', 'acacia_tree_tall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeRoundedBox, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunset_spotted', 'albino_royal', 'reticulated_bronze'], 'sunset_spotted');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const neckLength = clamp(options.neckLength, 1.05, 1.45, 1.25);
    const hornsStyle = clampInt(options.hornsStyle, 0, 2, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, neckLength, hornsStyle, nightMode, scale: S });

    const PALETTES = {
        sunset_spotted: { coat: '#D4A35C', spots: '#7A4928', mane: '#5A3A22', hooves: '#2A1D16', gem: '#FF9E2C' },
        albino_royal: { coat: '#EEF5FB', spots: '#C8D8E6', mane: '#C8B89A', hooves: '#8C7E6C', gem: '#00E5FF' },
        reticulated_bronze: { coat: '#8E5A36', spots: '#4A2F1E', mane: '#2A1D16', hooves: '#1A120E', gem: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.sunset_spotted;
    const gemHex = resolveHex(accentColor, pal.gem);

    // Height layout matching a stately, long-necked, long-legged giraffe with sloped back
    const L = strictLayout({
        S,
        len: 1.42 * S,
        halfL: 0.71 * S,
        chestRx: 0.32 * S,
        chestRy: 0.36 * S,
        hipY: 1.15 * S,       // High shoulder/hip starting height
        frontZ: 0.45 * S,
        rearZ: -0.45 * S,
        saddleZ: -0.05 * S,
        headLen: 0.42 * S,
        neckH: 1.15 * neckLength * S,  // Giraffe proportional height
        neckFwd: 0.42 * S
    });

    const matCoat = makeMat('mat_giraffe_coat', 'organic_skin', { color: pal.coat, roughness: 0.62, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matSpots = makeMat('mat_giraffe_spots', 'secondary_trim', { color: pal.spots, roughness: 0.65, metalness: 0.02 });
    const matMane = makeMat('mat_giraffe_mane', 'cloth_accent', { color: pal.mane, roughness: 0.78, metalness: 0.02 });
    const matHooves = makeMat('mat_giraffe_hooves', 'metal_hardware', { color: pal.hooves, roughness: 0.35, metalness: 0.12 });
    const matGem = makeMat('mat_giraffe_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.40 : 0.2,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.2, nightEmissive: gemHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunset_spotted;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_giraffe_coat) matByName.mat_giraffe_coat.color.set(p.coat);
        if (matByName.mat_giraffe_spots) matByName.mat_giraffe_spots.color.set(p.spots);
        if (matByName.mat_giraffe_mane) matByName.mat_giraffe_mane.color.set(p.mane);
        if (matByName.mat_giraffe_hooves) matByName.mat_giraffe_hooves.color.set(p.hooves);
        if (matByName.mat_giraffe_gem) {
            matByName.mat_giraffe_gem.color.set(g);
            setDayEmissive(matByName.mat_giraffe_gem, g, 0.2);
            setNightEmissive(matByName.mat_giraffe_gem, g, 1.40);
        }
    });

    // Body with sloped back (characteristic giraffe shoulder rise)
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 15], y: [-30, 30], z: [-12, 12] }
    }));
    
    // Sloped torso spec: higher at chest/shoulders, narrower/lower at tail
    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.96, 0.78, 0.05 * S, { dorsalRidge: 0.06, sternalKeel: 0.14 });
    bodyPivot.add(markNamedPart(makeMesh('giraffe_torso', torsoSpec.makeTorsoGeo(), matCoat)));

    // Sculpt spotted pattern overlay meshes on body sides
    const spotGeo1 = makeRoundedBox(0.18 * S, 0.18 * S, 0.015 * S, 0.03 * S, 1, 2.2);
    const spotL1 = makeMesh('giraffe_spot_l1', spotGeo1, matSpots);
    spotL1.position.set(L.chestRx * 0.95, 0.12 * S, 0.15 * S);
    spotL1.rotation.set(0, 0.15, -0.22);
    bodyPivot.add(spotL1);

    const spotR1 = makeMesh('giraffe_spot_r1', spotGeo1, matSpots);
    spotR1.position.set(-L.chestRx * 0.95, 0.12 * S, 0.15 * S);
    spotR1.rotation.set(0, -0.15, 0.22);
    bodyPivot.add(spotR1);

    // Neck & Head Integration
    const headSpec = { headProfile: 'equine_horse', headLen: L.headLen, craniumW: 0.18 * S, craniumH: 0.20 * S, snoutW: 0.10 * S, snoutH: 0.11 * S, snoutDrop: 0.04 * S };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S, name: 'giraffe_neck', neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.15 * S, rMid: 0.10 * S, rTip: 0.075 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 4 // More bones for elegant neck arch
    });

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-35, 30], y: [-45, 45], z: [-25, 25] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.82, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('giraffe_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);
    
    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matCoat, trim: matMane }, { faceHost: headOffset, archetypeRole: 'equine_horse' });

    // Ossicones (Giraffe Horns) & Royal Accents
    if (hornsStyle >= 1) {
        const hRad = 0.024 * S;
        const hLen = 0.14 * S;
        const ossiconeGeo = makeRoundedBox(hRad * 2, hLen, hRad * 2, hRad * 0.8, 1, 2.4);
        
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const horn = makeMesh(`giraffe_horn_${side}`, ossiconeGeo, matSpots);
            horn.position.set(sgn * 0.05 * S, 0.16 * S, -0.02 * S);
            horn.rotation.set(0.12, 0, -sgn * 0.14);
            headOffset.add(horn);

            if (hornsStyle === 2) {
                // Royal crown gems for tier 2
                const tipGemGeo = makeRoundedBox(0.025 * S, 0.025 * S, 0.025 * S, 0.008 * S, 1, 2.4);
                const tipGem = makeMesh(`giraffe_horn_gem_${side}`, tipGemGeo, matGem);
                tipGem.position.set(0, hLen * 0.52, 0);
                horn.add(tipGem);
            }
        }
    }

    // Long elegant legs drops to the floor
    const deg = Math.PI / 180;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        // Front legs are longer and hip positions slope forward
        const restX = isFront ? 5 : -12;
        const lowerX = isFront ? -10 : 28;
        const ankleX = isFront ? -4 : -16;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.44 + Math.cos(a2) * 0.38 + Math.cos(a3) * 0.18;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.20;
        const totalDrop = (L.hipY + originY - 0.05 * S) / Math.max(0.6, cosSum);
        
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true, upperLen: totalDrop * 0.44, lowerLen: totalDrop * 0.38, tarsusLen: totalDrop * 0.18,
                rTop: 0.09 * S, rJoint: 0.060 * S, rEnd: 0.045 * S, profile: 'anatomical_leg', isLeg: true,
                origin: [sgn * (sLeg.rx * 0.76), originY, zPos],
                restAngleXDeg: restX, lowerBendXDeg: lowerX, ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`, ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);
            
            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', { primary: matHooves, claw: matSpots }, { scale: S });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);
        }
    }

    // Tail with hairy tuft at the end
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matMane, {
        scale: S, style: 'terrestrial', name: 'giraffe_tail',
        points: [[0, 0, 0], [0, -0.22 * S, -0.12 * S], [0, -0.48 * S, -0.16 * S]],
        radii: [0.030 * S, 0.024 * S, 0.045 * S], boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 20], y: [-30, 30] } });
    }

    // Saddle, reins, and rideable setup
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    bodyPivot.add(markNamedPart(makeMesh('giraffe_saddle', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.18 * S, L.saddleZ + 0.18 * S, { thickness: 0.020 * S }), matSpots)));
    buildSaddleBedroll('giraffe_bedroll', torsoSpec, { cloth: matMane, strap: matSpots, buckle: matHooves }, {
        scale: S, zCenter: L.saddleZ - 0.20 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
    });

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.030 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.02 * S), sMid.cy + 0.04 * S, L.saddleZ + 0.04 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 30], z: [-12, 20] }
        });
        const iron = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.026 * S, 0.38 * S, 0.07 * S, 0.008 * S, 1, 2.8), matHooves);
        iron.position.set(0, -0.20 * S, 0);
        stPivot.add(iron);
        
        addSocket(`stirrup_${side}`, stPivot, [0, -0.38 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.06 * S, -0.04 * S, L.headLen * 0.70], [0, 0, 0], { accepts: ['reins_anchor'] });
    }

    addSocket('head_top', headOffset, [0, 0.12 * S, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.05 * S, L.headLen * 0.82], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_giraffe_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.hipY - 0.05 * S).toFixed(4)),
            frontLegLength: Number((L.hipY - 0.05 * S).toFixed(4)),
            rearLegLength: Number((L.hipY - 0.05 * S).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.38 * S).toFixed(4))
        }
    });
}