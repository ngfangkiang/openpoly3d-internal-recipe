// Asset: creature_jaw_pincer | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Stylized vinyl armored stag-beetle creature with twin articulated mandible pincer jaws.
// Unified hybrid-skinned hexapod rig (6 legs, articulated pincers, antennae, segmented abdomen).

export const meta = {
    id: 'creature_jaw_pincer',
    name: 'Creature Jaw Pincer',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['articulated_pincers', 'hexapod_locomotion', 'equippable_sockets'],
    sceneTags: ['insect', 'beetle', 'pincer', 'jaw', 'creature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'stag_emerald', options: ['stag_emerald', 'obsidian_ember', 'gilded_scarab'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pincerLength: { type: 'number', group: 'proportion', default: 0.34, min: 0.24, max: 0.44, step: 0.04 },
        carapaceTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 2, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Stag Pincer', values: { colorway: 'stag_emerald', accentColor: '', pincerLength: 0.34, carapaceTier: 1, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Nymph Snapper', values: { colorway: 'stag_emerald', accentColor: '', pincerLength: 0.24, carapaceTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Titan Royal Beetle', values: { colorway: 'gilded_scarab', accentColor: '', pincerLength: 0.44, carapaceTier: 2, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Ember Glow Pincer', values: { colorway: 'obsidian_ember', accentColor: '#FF9E2C', pincerLength: 0.36, carapaceTier: 1, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Sleek Scarab', values: { colorway: 'gilded_scarab', accentColor: '#00E5FF', pincerLength: 0.30, carapaceTier: 2, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['giant_leaf_mantis', 'glowing_spore_mushroom', 'mossy_hollow_log', 'amber_resin_crystal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedSaddlePad, makeConformedHeadArmor, makeCurvedPatch,
        makeSkinnedLimb, makeTaperedTube, makeBeveledExtrude, makeRoundedBox, makeSmoothBlob,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['stag_emerald', 'obsidian_ember', 'gilded_scarab'], 'stag_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pincerLength = clamp(options.pincerLength, 0.24, 0.44, 0.34);
    const carapaceTier = clampInt(options.carapaceTier, 0, 2, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, pincerLength, carapaceTier, nightMode, scale: S });

    const PALETTES = {
        stag_emerald: { chitin: '#2A6B52', elytra: '#1E4F3D', belly: '#D9C29C', horn: '#3E2B22', metal: '#D4A24C', trim: '#4A3628', glow: '#00E5FF' },
        obsidian_ember: { chitin: '#2B2F3A', elytra: '#1D2028', belly: '#6E5A52', horn: '#1F1B1E', metal: '#B87B44', trim: '#3D2A26', glow: '#FF9E2C' },
        gilded_scarab: { chitin: '#274E8A', elytra: '#1C3866', belly: '#E8D5B0', horn: '#4A3520', metal: '#E6B84C', trim: '#5A3A22', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.stag_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bodyLen: 0.62 * S,
        halfL: 0.31 * S,
        chestRx: 0.195 * S,
        chestRy: 0.145 * S,
        hipY: 0.255 * S,
        frontZ: 0.195 * S,
        midZ: 0.015 * S,
        rearZ: -0.175 * S,
        headLen: 0.23 * S,
        craniumW: 0.215 * S,
        craniumH: 0.165 * S,
        snoutW: 0.155 * S,
        snoutH: 0.105 * S,
        pincerLen: pincerLength * S,
        footPadH: 0.022 * S
    });

    const matChitin = makeMat('mat_pincer_chitin', 'primary_surface', { color: pal.chitin, roughness: 0.34, metalness: 0.14, microKind: 'scales' });
    const matElytra = makeMat('mat_pincer_elytra', 'primary_surface', { color: pal.elytra, roughness: 0.30, metalness: 0.18, microKind: 'scales' });
    const matBelly = makeMat('mat_pincer_belly', 'organic_skin', { color: pal.belly, roughness: 0.56, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matHorn = makeMat('mat_pincer_horn', 'secondary_trim', { color: pal.horn, roughness: 0.42, metalness: 0.08, microKind: 'horn_bone' });
    const matTrim = makeMat('mat_pincer_trim', 'secondary_trim', { color: pal.trim, roughness: 0.70, metalness: 0.04, microKind: 'hide_wrinkle' });
    const matMetal = makeMat('mat_pincer_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_pincer_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.stag_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pincer_chitin) matByName.mat_pincer_chitin.color.set(p.chitin);
        if (matByName.mat_pincer_elytra) matByName.mat_pincer_elytra.color.set(p.elytra);
        if (matByName.mat_pincer_belly) matByName.mat_pincer_belly.color.set(p.belly);
        if (matByName.mat_pincer_horn) matByName.mat_pincer_horn.color.set(p.horn);
        if (matByName.mat_pincer_trim) matByName.mat_pincer_trim.color.set(p.trim);
        if (matByName.mat_pincer_metal) matByName.mat_pincer_metal.color.set(p.metal);
        if (matByName.mat_pincer_glow) {
            matByName.mat_pincer_glow.color.set(g);
            setDayEmissive(matByName.mat_pincer_glow, g, 0.20);
            setNightEmissive(matByName.mat_pincer_glow, g, 1.35);
        }
    });

    // 1. Primary Trunk & Segmented Chitin Carapace
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-30, 30], z: [-14, 14] }
    }));
    const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.chestRx, L.chestRy, 0.94, 1.04, 0.024 * S, {
        dorsalRidge: 0.05, sternalKeel: 0.02, bellyFlat: 0.14
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('pincer_torso', torsoGeo, matChitin)));
    torsoGeo.dispose();

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.48, L.bodyLen * 0.68, 0.010 * S, 1 / (sMid.rx * 1.06), 0, { segX: 6, segY: 3, oval: 0.86 });
    const bellyPatch = makeMesh('pincer_belly_plate', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    // Pronotum collar shield + split elytra wing-cases
    const pronotumGeo = makeConformedSaddlePad(torsoSpec, L.halfL * 0.18, L.halfL * 0.80, {
        segZ: 6, segA: 12, spanAngleDeg: 146, thickness: 0.018 * S, clearance: 0.005 * S
    });
    bodyPivot.add(markNamedPart(makeMesh('pincer_pronotum', pronotumGeo, matChitin)));
    pronotumGeo.dispose();

    const elytraGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.82, L.halfL * 0.16, {
        segZ: 8, segA: 14, spanAngleDeg: 158, thickness: 0.016 * S, clearance: 0.006 * S
    });
    bodyPivot.add(markNamedPart(makeMesh('pincer_elytra_shell', elytraGeo, matElytra)));
    elytraGeo.dispose();

    const seamPts = [];
    for (let i = 0; i <= 6; i++) {
        const z = -L.halfL * 0.78 + (i / 6) * (L.halfL * 0.90);
        const pt = torsoSpec.evalSurfaceAt(z, 0, 0.022 * S);
        seamPts.push(pt);
    }
    const seamGeo = makeTaperedTube(seamPts, [0.007 * S, 0.011 * S, 0.008 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
    bodyPivot.add(makeMesh('pincer_elytra_seam', seamGeo, matMetal));
    seamGeo.dispose();

    if (carapaceTier >= 1) {
        for (const [idx, zRib] of [-0.14 * S, -0.02 * S, 0.11 * S].entries()) {
            const ribGeo = makeConformedSaddlePad(torsoSpec, zRib - 0.024 * S, zRib + 0.024 * S, {
                segZ: 3, segA: 10, spanAngleDeg: 132, thickness: 0.011 * S, clearance: 0.016 * S
            });
            bodyPivot.add(makeMesh(`pincer_carapace_rib_${idx + 1}`, ribGeo, matMetal));
            ribGeo.dispose();
        }
        const hornPts = [
            torsoSpec.evalSurfaceAt(L.halfL * 0.56, 0, 0.006 * S),
            torsoSpec.evalSurfaceAt(L.halfL * 0.66, 0, 0.056 * S),
            torsoSpec.evalSurfaceAt(L.halfL * 0.78, 0, 0.088 * S)
        ];
        const dorsalHornGeo = makeTaperedTube(hornPts, [0.024 * S, 0.016 * S, 0.006 * S], 8, 6);
        bodyPivot.add(markNamedPart(makeMesh('pincer_pronotum_horn', dorsalHornGeo, matHorn)));
        dorsalHornGeo.dispose();
    }

    if (carapaceTier >= 2) {
        const crestGeo = makeBeveledExtrude([[0, 0], [0.048 * S, 0.014 * S], [0.014 * S, 0.064 * S], [-0.028 * S, 0.036 * S]], 0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S });
        for (const [idx, zSp] of [-0.18 * S, -0.08 * S, 0.04 * S].entries()) {
            const spPt = torsoSpec.evalSurfaceAt(zSp, 0, 0.012 * S);
            const spMesh = makeMesh(`pincer_dorsal_spine_${idx + 1}`, crestGeo, matHorn);
            spMesh.position.set(spPt[0], spPt[1], spPt[2]);
            bodyPivot.add(spMesh);
        }
        crestGeo.dispose();

        const pauldronGeo = makeRoundedBox(0.058 * S, 0.048 * S, 0.11 * S, 0.016 * S, 2, 2.3);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const shFrame = torsoSpec.evalSurfaceFrameAt(L.halfL * 0.44, sgn * 1.05, 0.014 * S);
            const shPlate = makeMesh(`pincer_shoulder_guard_${side}`, pauldronGeo, matMetal);
            shPlate.position.set(...shFrame.pos);
            shPlate.rotation.set(0, sgn * 0.18, -sgn * 0.52);
            bodyPivot.add(shPlate);
        }
        pauldronGeo.dispose();
    }

    // Hero Asymmetric Accent: right-flank amber/glow spore-pod + brass clasp
    const flankFrame = torsoSpec.evalSurfaceFrameAt(-0.08 * S, -1.18, 0.008 * S);
    const podRimGeo = makeRoundedBox(0.034 * S, 0.044 * S, 0.068 * S, 0.012 * S, 2, 2.3);
    const podRim = makeMesh('pincer_flank_pod_rim', podRimGeo, matMetal);
    podRim.position.set(...flankFrame.pos);
    podRim.rotation.set(0, -0.14, 0.62);
    bodyPivot.add(podRim);
    podRimGeo.dispose();

    const podCoreGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.85, scaleY: 0.95, scaleZ: 1.45 });
    const podCore = makeMesh('pincer_flank_pod_core', podCoreGeo, matGlow, false);
    podCore.position.set(0.008 * S, 0.006 * S, 0);
    podRim.add(podCore);
    podCoreGeo.dispose();

    // 2. Muscular Short Insect Neck & Armored Head
    const headSpec = {
        headProfile: 'arthropod_insect',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.018 * S,
        browRidge: 0.022 * S,
        cheekboneFlare: 0.024 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matTrim, {
        scale: S, name: 'pincer_neck', zNeck: L.halfL * 0.80,
        neckH: 0.045 * S, neckFwd: 0.095 * S,
        rBase: 0.088 * S, rMid: 0.078 * S, rTip: 0.068 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 2
    });

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 26], y: [-38, 38], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_rest_offset', [0.14, 0, 0], [0, -0.012 * S, 0.015 * S], { isPreview: false });
    const headGeo = makeCreatureHeadLoft(headSpec);
    const headMesh = markNamedPart(makeMesh('pincer_head', headGeo, matChitin));
    headOffset.add(headMesh);
    headGeo.dispose();

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matChitin, primary: matChitin, trim: matTrim, horn: matHorn
    }, {
        faceHost: headOffset, archetypeRole: 'arthropod_insect',
        irisColor: glowHex, pupilShape: 'round', hasArticulatedJaw: false
    });

    const crownPlateGeo = makeConformedHeadArmor(headSpec, {
        tStart: 0.14, tEnd: 0.72, clearance: 0.008 * S, thickness: 0.011 * S, spanAngleDeg: 74, crestHeight: 0.012 * S
    });
    headOffset.add(makeMesh('pincer_head_crest', crownPlateGeo, matElytra));
    crownPlateGeo.dispose();

    const rGem = 0.022 * S;
    const browGemGeo = makeSmoothBlob(rGem, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.35 });
    const browGem = makeMesh('pincer_brow_gem', browGemGeo, matGlow, false);
    browGem.position.set(0, L.craniumH * 0.44 + 0.018 * S, L.headLen * 0.30);
    headOffset.add(browGem);
    browGemGeo.dispose();

    // Lower labium jaw (hosts mouth_fx socket)
    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headOffset, [0, -L.craniumH * 0.24, L.headLen * 0.34], {
        role: 'jaw_chomp', kind: 'skinned_bone', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 34] }
    }));
    const labiumGeo = makeRoundedBox(L.snoutW * 0.62, 0.032 * S, L.headLen * 0.42, 0.012 * S, 2, 2.3);
    const labiumMesh = makeMesh('pincer_lower_jaw', labiumGeo, matTrim);
    labiumMesh.position.set(0, -0.006 * S, L.headLen * 0.16);
    jawPivot.add(labiumMesh);
    labiumGeo.dispose();

    // 3. Hero Twin Articulated Mandible Jaw Pincers (jaw_l_pivot / jaw_r_pivot)
    const rJawBase = 0.034 * S;
    const jawSocketGeo = makeRoundedBox(0.056 * S, 0.052 * S, 0.056 * S, 0.016 * S, 2, 2.2);
    const toothGeo = makeBeveledExtrude([[0, -0.014 * S], [0.032 * S, 0], [0, 0.014 * S]], 0.014 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.004 * S });
    const spurGeo = makeBeveledExtrude([[0, -0.012 * S], [0.044 * S, 0.010 * S], [0, 0.014 * S]], 0.016 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.004 * S });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const jawPincerPivot = markNamedPart(makeBonePivot(`jaw_${side}_pivot`, headOffset, [
            sgn * (L.snoutW * 0.42),
            -L.craniumH * 0.10,
            L.headLen * 0.60
        ], {
            role: 'pincer_clamp', kind: 'skinned_bone', order: 'YXZ', axes: ['y', 'x'],
            limitsDeg: side === 'l' ? { y: [-32, 26], x: [-10, 14] } : { y: [-26, 32], x: [-10, 14] }
        }));

        const socketMesh = makeMesh(`pincer_jaw_socket_${side}`, jawSocketGeo, matMetal);
        socketMesh.position.set(0, 0, -0.006 * S);
        jawPincerPivot.add(socketMesh);

        const pLen = L.pincerLen;
        const pincerPts = [
            [0, 0, -0.015 * S],
            [sgn * (pLen * 0.24), 0.010 * S, pLen * 0.28],
            [sgn * (pLen * 0.28), 0.022 * S, pLen * 0.62],
            [sgn * (pLen * 0.12), 0.028 * S, pLen * 0.88],
            [-sgn * (pLen * 0.04), 0.024 * S, pLen * 1.02]
        ];
        const pincerRadii = [rJawBase, rJawBase * 0.92, rJawBase * 0.78, rJawBase * 0.52, rJawBase * 0.22];
        const pincerGeo = makeTaperedTube(pincerPts, pincerRadii, 16, 8, { profile: 'd_trim', aspect: 0.82, normalHint: [0, 1, 0] });
        const pincerMesh = markNamedPart(makeMesh(`pincer_mandible_${side}`, pincerGeo, matHorn));
        jawPincerPivot.add(pincerMesh);
        pincerGeo.dispose();

        // Inner serration teeth along concave mandible curve
        const toothAnchors = [
            { pos: [sgn * (pLen * 0.19), 0.010 * S, pLen * 0.34], yaw: sgn * 0.20, sc: 1.0 },
            { pos: [sgn * (pLen * 0.22), 0.018 * S, pLen * 0.56], yaw: sgn * 0.05, sc: 1.15 },
            { pos: [sgn * (pLen * 0.13), 0.024 * S, pLen * 0.76], yaw: -sgn * 0.28, sc: 0.88 }
        ];
        for (const [tIdx, ta] of toothAnchors.entries()) {
            const tooth = makeMesh(`pincer_tooth_${side}_${tIdx + 1}`, toothGeo, matMetal);
            tooth.position.set(ta.pos[0], ta.pos[1], ta.pos[2]);
            tooth.rotation.set(0, (side === 'l' ? Math.PI : 0) + ta.yaw, 0);
            tooth.scale.set(ta.sc, ta.sc, ta.sc);
            jawPincerPivot.add(tooth);
        }

        if (carapaceTier >= 2) {
            const spur = makeMesh(`pincer_outer_spur_${side}`, spurGeo, matMetal);
            spur.position.set(sgn * (pLen * 0.27), 0.022 * S, pLen * 0.64);
            spur.rotation.set(0, side === 'l' ? -0.35 : Math.PI + 0.35, 0);
            jawPincerPivot.add(spur);
        }
    }
    jawSocketGeo.dispose();
    toothGeo.dispose();
    spurGeo.dispose();

    // 4. Expressive Articulated Antennae (Hero Asymmetry)
    const rAntClub = 0.016 * S;
    const antClubGeo = makeSmoothBlob(rAntClub, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.55 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const antPivot = makeBonePivot(`antenna_${side}_pivot`, headOffset, [
            sgn * (L.craniumW * 0.32),
            L.craniumH * 0.28,
            L.headLen * 0.50
        ], {
            role: 'antenna_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 25], y: [-30, 30], z: [-20, 20] }
        });
        const tiltZ = side === 'l' ? 0.14 : -0.26;
        const antOff = makeBoneOffset(antPivot, `antenna_${side}_off`, [-0.10, 0, tiltZ], [0, 0, 0], { isPreview: false });
        const antPts = [
            [0, 0, -0.012 * S],
            [sgn * 0.055 * S, 0.042 * S, 0.055 * S],
            [sgn * 0.095 * S, 0.052 * S, 0.125 * S]
        ];
        const antGeo = makeTaperedTube(antPts, [0.010 * S, 0.008 * S, 0.006 * S], 10, 6);
        antOff.add(makeMesh(`pincer_antenna_${side}`, antGeo, matTrim));
        antGeo.dispose();

        const club = makeMesh(`pincer_antenna_club_${side}`, antClubGeo, matMetal);
        club.position.set(sgn * 0.095 * S, 0.052 * S, 0.128 * S);
        antOff.add(club);
    }
    antClubGeo.dispose();

    // 5. Six-Legged Hexapod Articulated Rig (leg_l1..3_pivot / leg_r1..3_pivot)
    const deg = Math.PI / 180;
    const coxaCapGeo = makeRoundedBox(0.056 * S, 0.048 * S, 0.056 * S, 0.016 * S, 2, 2.2);
    const greaveGeo = makeRoundedBox(0.042 * S, 0.068 * S, 0.046 * S, 0.014 * S, 2, 2.2);
    const footClawGeo = makeRoundedBox(0.044 * S, L.footPadH * 1.4, 0.062 * S, 0.012 * S, 2, 2.2);
    const legSpecs = [
        { idx: 1, zPos: L.frontZ, restX: 16, lowerX: -20, xScale: 0.86 },
        { idx: 2, zPos: L.midZ, restX: 2, lowerX: -6, xScale: 0.94 },
        { idx: 3, zPos: L.rearZ, restX: -16, lowerX: 22, xScale: 0.86 }
    ];
    const pairLegLens = [];
    for (const cfg of legSpecs) {
        const sLeg = torsoSpec.evalAtZ(cfg.zPos);
        const originY = sLeg.cy - sLeg.ry * 0.24;
        const a1 = cfg.restX * deg;
        const a2 = (cfg.restX + cfg.lowerX) * deg;
        const cosSum = Math.cos(a1) * 0.46 + Math.cos(a2) * 0.54;
        const totalDrop = Math.max(0.10 * S, (L.hipY + originY - L.footPadH) / Math.max(0.65, cosSum));
        pairLegLens.push(totalDrop);
        const upperLen = totalDrop * 0.46;
        const lowerLen = totalDrop * 0.54;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${side}${cfg.idx}`, matHorn, {
                upperLen, lowerLen,
                rTop: 0.032 * S, rJoint: 0.025 * S, rEnd: 0.019 * S,
                chubbyFlare: 0.16, isLeg: true,
                origin: [sgn * (sLeg.rx * cfg.xScale), originY, cfg.zPos],
                restAngleXDeg: cfg.restX, lowerBendXDeg: cfg.lowerX,
                upperBoneName: `leg_${side}${cfg.idx}_pivot`,
                lowerBoneName: `shin_${side}${cfg.idx}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const coxaCap = makeMesh(`pincer_coxa_${side}${cfg.idx}`, coxaCapGeo, matChitin);
            coxaCap.position.set(0, -0.012 * S, 0);
            leg.upperAttachFrame.add(coxaCap);

            if (carapaceTier >= 1) {
                const greave = makeMesh(`pincer_greave_${side}${cfg.idx}`, greaveGeo, matMetal);
                greave.position.set(sgn * 0.008 * S, -lowerLen * 0.36, 0.006 * S);
                leg.lowerAttachFrame.add(greave);
            }

            const foot = makeMesh(`pincer_foot_${side}${cfg.idx}`, footClawGeo, matTrim);
            foot.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.004 * S, leg.endLocalPos[2] + 0.012 * S);
            leg.lowerBone.add(foot);
        }
    }
    coxaCapGeo.dispose();
    greaveGeo.dispose();
    footClawGeo.dispose();

    // 6. Segmented Abdomen Tail, Twin Cerci & Bioluminescent Rear Glands
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matElytra, {
        scale: S, style: 'terrestrial', name: 'pincer_abdomen_tail',
        zAttach: -L.halfL * 0.78,
        points: [[0, 0, 0], [0, -0.012 * S, -0.085 * S], [0, 0.016 * S, -0.165 * S]],
        radii: [0.068 * S, 0.052 * S, 0.026 * S],
        boneCount: 2, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-22, 26], y: [-35, 35] } });
    }

    const rGland = 0.019 * S;
    const glandGeo = makeSmoothBlob(rGland, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.25 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cerciPts = [
            [sgn * 0.018 * S, 0.004 * S, 0.012 * S],
            [sgn * 0.042 * S, 0.018 * S, -0.048 * S],
            [sgn * 0.024 * S, 0.032 * S, -0.092 * S]
        ];
        const cerciGeo = makeTaperedTube(cerciPts, [0.013 * S, 0.010 * S, 0.004 * S], 8, 6);
        tailRes.tipBone.add(makeMesh(`pincer_cerci_${side}`, cerciGeo, matHorn));
        cerciGeo.dispose();

        const gland = makeMesh(`pincer_rear_gland_${side}`, glandGeo, matGlow, false);
        gland.position.set(sgn * (sRear.rx * 0.56), sRear.cy + sRear.ry * 0.25, -L.halfL * 0.74);
        bodyPivot.add(gland);
    }
    glandGeo.dispose();

    // 7. Standard Hardware Sockets & Physics Colliders
    const seatPt = torsoSpec.evalSurfaceAt(0, 0, 0.030 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, L.craniumH * 0.56, L.headLen * 0.22], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0.012 * S, L.headLen * 0.34 + L.pincerLen * 0.45], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_pincer_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headPivot, { name: 'col_pincer_jaws', type: 'box', parentNode: headPivot, layer: 'creature' });

    const avgLegLen = (pairLegLens[0] + pairLegLens[1] + pairLegLens[2]) / 3;
    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(avgLegLen.toFixed(4)),
            frontLegLength: Number(pairLegLens[0].toFixed(4)),
            rearLegLength: Number(pairLegLens[2].toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            stridePhaseCount: 6
        }
    });
}