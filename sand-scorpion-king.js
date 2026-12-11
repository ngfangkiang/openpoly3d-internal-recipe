// Asset: sand_scorpion_king | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Sand Scorpion King: 8-legged arachnid boss with articulated pincers, overarching venom stinger & royal desert barding.
export const meta = {
    id: 'sand_scorpion_king',
    name: 'Sand Scorpion King',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['boss_creature', 'articulated_pincers', 'venom_stinger', 'equippable_sockets'],
    sceneTags: ['scorpion', 'arachnid', 'desert', 'boss', 'king', 'monster', 'insect', 'chitin'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pharaoh_gold', options: ['pharaoh_gold', 'obsidian_emperor', 'crimson_dune'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.45, min: 1.25, max: 1.70, step: 0.05 },
        pincerScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pharaoh Gold King', values: { colorway: 'pharaoh_gold', accentColor: '', bodyLength: 1.45, pincerScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Dune Stalker', values: { colorway: 'crimson_dune', accentColor: '', bodyLength: 1.25, pincerScale: 0.85, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Warlord Sovereign', values: { colorway: 'pharaoh_gold', accentColor: '#FF9E2C', bodyLength: 1.70, pincerScale: 1.25, armorTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Obsidian Venom Night', values: { colorway: 'obsidian_emperor', accentColor: '#00E5FF', bodyLength: 1.48, pincerScale: 1.05, armorTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Crowned', values: { colorway: 'crimson_dune', accentColor: '#FF3B6B', bodyLength: 1.55, pincerScale: 1.15, armorTier: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['desert_scarab_guard', 'pharaoh_relic_staff', 'arid_obelisk_shrine', 'venom_vial_pickup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, makeOffsetGroup, makeStrutBetween,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureTail, buildMechanicalLeg,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pharaoh_gold', 'obsidian_emperor', 'crimson_dune'], 'pharaoh_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.25, 1.70, 1.45);
    const pincerScale = clamp(options.pincerScale, 0.80, 1.25, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, pincerScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        pharaoh_gold: {
            chitin: '#C8944A', belly: '#E8D4A8', dark: '#4E3320',
            gold: '#D8A842', cloth: '#2A5CA8', stinger: '#1E1A18', venom: '#00E5A0'
        },
        obsidian_emperor: {
            chitin: '#2F3440', belly: '#5A6375', dark: '#1B1F28',
            gold: '#B8C4D0', cloth: '#B82E42', stinger: '#14171E', venom: '#00E5FF'
        },
        crimson_dune: {
            chitin: '#A83C2E', belly: '#E2C285', dark: '#3E211A',
            gold: '#D48A42', cloth: '#247A70', stinger: '#221818', venom: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.pharaoh_gold;
    const venomHex = resolveHex(accentColor, pal.venom);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.34 * S,
        chestRy: 0.21 * S,
        hipY: 0.44 * S,
        headLen: 0.36 * S,
        headW: 0.30 * S,
        headH: 0.22 * S,
        saddleZ: 0.04 * S,
        pScale: pincerScale * S,
        frontLegZ: bodyLength * 0.30 * S,
        rearLegZ: -bodyLength * 0.30 * S,
        rCoxa: 0.064 * S,
        rFemur: 0.044 * S,
        rKnee: 0.052 * S,
        rTibia: 0.032 * S,
        rOcelli: 0.015 * S
    });

    const matChitin = makeMat('mat_scorp_chitin', 'primary_surface', {
        color: pal.chitin, roughness: 0.44, metalness: 0.06,
        microKind: 'scales', aoMode: 'warm', weathering: 'subtle'
    });
    const matBelly = makeMat('mat_scorp_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.62, metalness: 0.02,
        microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matDark = makeMat('mat_scorp_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.56, metalness: 0.05,
        microKind: 'horn_bone', aoMode: 'warm'
    });
    const matGold = makeMat('mat_scorp_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCloth = makeMat('mat_scorp_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02,
        microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matStinger = makeMat('mat_scorp_stinger', 'stone_mineral', {
        color: pal.stinger, roughness: 0.14, metalness: 0.18
    });
    const matVenom = makeMat('mat_scorp_venom', 'emissive_core', {
        color: venomHex, roughness: 0.12, metalness: 0.10,
        emissive: venomHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: venomHex, dayEmissiveIntensity: 0.28,
        nightEmissive: venomHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('decal_scorp_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
            bgColor: pal.dark, primaryColor: pal.gold, accentColor: venomHex, transparentBg: false
        });
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = w * 0.035;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.38 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pharaoh_gold;
        const vHex = rHex(applied.accentColor, p.venom);
        if (matByName.mat_scorp_chitin) matByName.mat_scorp_chitin.color.set(p.chitin);
        if (matByName.mat_scorp_belly) matByName.mat_scorp_belly.color.set(p.belly);
        if (matByName.mat_scorp_dark) matByName.mat_scorp_dark.color.set(p.dark);
        if (matByName.mat_scorp_gold) matByName.mat_scorp_gold.color.set(p.gold);
        if (matByName.mat_scorp_cloth) matByName.mat_scorp_cloth.color.set(p.cloth);
        if (matByName.mat_scorp_stinger) matByName.mat_scorp_stinger.color.set(p.stinger);
        if (matByName.mat_scorp_venom) {
            matByName.mat_scorp_venom.color.set(vHex);
            setDayEmissive(matByName.mat_scorp_venom, vHex, 0.28);
            setNightEmissive(matByName.mat_scorp_venom, vHex, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-30, 30], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 1.04, 0.70, 0.035 * S, {
        dorsalRidge: 0.09, sternalKeel: 0.05, bellyFlat: 0.14
    });
    const torsoMesh = markNamedPart(makeMesh('scorp_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 14 }), matChitin));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.68);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.68);

    const tergiteCount = 6;
    for (let i = 0; i < tergiteCount; i++) {
        const u = i / (tergiteCount - 1);
        const zT = L.halfL * (0.56 - u * 1.24);
        const sl = torsoSpec.evalAtZ(zT);
        const plateW = sl.rx * (1.88 - u * 0.14);
        const plateL = (L.len * 0.135);
        const plateH = 0.032 * S + (i % 2) * 0.006 * S;
        const plateGeo = makeRoundedBox(plateW, plateH, plateL, 0.012 * S, { segments: 2, smoothness: 2.35, taper: 0.92 });
        const plateMesh = makeMesh(`tergite_plate_${i + 1}`, plateGeo, i % 2 === 0 ? matChitin : matDark);
        plateMesh.position.set(0, sl.topY + 0.008 * S + (i % 2) * 0.004 * S, zT);
        plateMesh.rotation.x = -0.10 - u * 0.08;
        bodyPivot.add(plateMesh);
        plateGeo.dispose();

        if (armorTier >= 1 && Math.abs(zT - L.saddleZ) > 0.16 * S) {
            const ridgeGeo = makeRoundedBox(0.052 * S, 0.026 * S, plateL * 0.78, 0.008 * S, 1, 2.3);
            const ridge = makeMesh(`dorsal_keel_${i + 1}`, ridgeGeo, matGold);
            ridge.position.set(0, sl.topY + 0.024 * S + (i % 2) * 0.004 * S, zT);
            ridge.rotation.x = -0.10 - u * 0.08;
            bodyPivot.add(ridge);
            ridgeGeo.dispose();
        }
    }

    const crestPadGeo = makeLatheProfile([
        [0, 0], [0.135 * S, 0], [0.142 * S, 0.010 * S], [0.128 * S, 0.022 * S], [0, 0.022 * S]
    ], 14);
    const crestPad = markNamedPart(makeMesh('royal_dorsal_medallion', crestPadGeo, matGold));
    crestPad.position.set(0, sMid.topY + 0.014 * S, L.saddleZ);
    bodyPivot.add(crestPad);
    crestPadGeo.dispose();
    mountSurfaceDecal('decal_royal_scarab', crestPad, decalCrest, [0.22 * S, 0.22 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: crestPad
    });

    for (let i = 0; i < 4; i++) {
        const zV = L.halfL * (0.44 - i * 0.30);
        const sv = torsoSpec.evalAtZ(zV);
        const bellyGeo = makeCurvedPatch(sv.rx * 1.48, L.len * 0.16, 0.018 * S, 1.45, 0.35, { segX: 6, segY: 3, oval: 0.35 });
        const bellyMesh = makeMesh(`sternite_belly_${i + 1}`, bellyGeo, matBelly);
        bellyMesh.position.set(0, sv.botY - 0.004 * S, zV);
        bellyMesh.rotation.x = Math.PI * 0.5;
        bodyPivot.add(bellyMesh);
        bellyGeo.dispose();
    }

    if (armorTier >= 3) {
        const spineZs = [L.saddleZ + 0.30 * S, L.saddleZ - 0.26 * S];
        for (let si = 0; si < spineZs.length; si++) {
            const zs = spineZs[si];
            const ss = torsoSpec.evalAtZ(zs);
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const fr = torsoSpec.evalSurfaceFrameAt(zs, sgn * 0.56, 0.010 * S);
                const crystalGeo = makeLatheProfile([
                    [0, 0], [0.036 * S, 0.015 * S], [0.044 * S, 0.08 * S], [0.018 * S, 0.17 * S], [0, 0.20 * S]
                ], 6);
                const crystal = makeMesh(`venom_crystal_${si + 1}_${side}`, crystalGeo, matVenom);
                crystal.position.set(fr.pos[0], ss.topY + 0.005 * S, zs);
                crystal.rotation.set(-0.22, 0, -sgn * 0.42);
                bodyPivot.add(crystal);
                crystalGeo.dispose();

                const collarGeo = makeLatheProfile([
                    [0, 0], [0.050 * S, 0], [0.048 * S, 0.036 * S], [0, 0.036 * S]
                ], 8);
                const collar = makeMesh(`crystal_collar_${si + 1}_${side}`, collarGeo, matGold);
                collar.position.copy(crystal.position);
                collar.rotation.copy(crystal.rotation);
                bodyPivot.add(collar);
                collarGeo.dispose();
            }
        }
    }

    if (armorTier >= 2) {
        const flankFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.10 * S, 1.18, 0.012 * S);
        const sashGeo = makeBeveledExtrude([
            [-0.085 * S, 0], [0.085 * S, 0], [0.105 * S, -0.22 * S], [0, -0.30 * S], [-0.095 * S, -0.21 * S]
        ], 0.018 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 });
        const sash = markNamedPart(makeMesh('royal_flank_banner_l', sashGeo, matCloth));
        sash.position.set(flankFrame.pos[0] + 0.018 * S, flankFrame.pos[1] - 0.01 * S, flankFrame.pos[2]);
        sash.rotation.set(0.06, Math.PI * 0.5, 0.16);
        bodyPivot.add(sash);
        sashGeo.dispose();

        const claspGeo = makeRoundedBox(0.18 * S, 0.036 * S, 0.032 * S, 0.008 * S, 1, 2.3);
        const clasp = makeMesh('royal_banner_clasp_l', claspGeo, matGold);
        clasp.position.set(flankFrame.pos[0] + 0.012 * S, flankFrame.pos[1] + 0.004 * S, flankFrame.pos[2]);
        clasp.rotation.set(0, Math.PI * 0.5, 0);
        bodyPivot.add(clasp);
        claspGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, sFront.cy + 0.015 * S, L.halfL * 0.72], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 22], y: [-28, 28], z: [-14, 14] }
    }));
    const headSpec = {
        headProfile: 'arthropod_insect',
        headLen: L.headLen,
        craniumW: L.headW,
        craniumH: L.headH,
        snoutW: L.headW * 0.66,
        snoutH: L.headH * 0.60,
        snoutDrop: 0.018 * S,
        browRidge: 0.14
    };
    const headMesh = markNamedPart(makeMesh('scorp_prosoma_head', makeCreatureHeadLoft(headSpec), matChitin));
    headPivot.add(headMesh);

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matChitin, trim: matDark, horn: matGold
    }, {
        faceHost: headPivot, archetypeRole: 'arthropod_insect',
        irisColor: venomHex, pupilShape: 'slit', hasArticulatedJaw: false, skipNose: true
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (let oi = 0; oi < 2; oi++) {
            const pO = evalCreatureHeadPoint(headSpec, 0.44 + oi * 0.16, sgn * (48 + oi * 14), -0.003 * S);
            const oGeo = makeSmoothBlob(L.rOcelli * (1.0 - oi * 0.18), { wSeg: 8, hSeg: 6, amp: 0.04 });
            const oMesh = makeMesh(`ocelli_${side}_${oi + 1}`, oGeo, matVenom);
            oMesh.position.set(...pO);
            headPivot.add(oMesh);
            oGeo.dispose();
        }
    }

    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -L.headH * 0.20, L.headLen * 0.56], {
        role: 'jaw_bite', kind: 'skinned_bone', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 34] }
    }));
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const chelPts = [
            [sgn * 0.048 * S, 0, -0.02 * S],
            [sgn * 0.068 * S, -0.015 * S, 0.065 * S],
            [sgn * 0.028 * S, -0.032 * S, 0.135 * S]
        ];
        const chelGeo = makeTaperedTube(chelPts, [0.032 * S, 0.024 * S, 0.008 * S], 8, 7, { capEnds: true });
        jawPivot.add(makeMesh(`chelicera_${side}`, chelGeo, matStinger));
        chelGeo.dispose();
    }

    if (armorTier >= 1) {
        const crownPt = evalCreatureHeadPoint(headSpec, 0.28, 0, -0.006 * S);
        const crownGroup = makeOffsetGroup(headPivot, 'king_crown_offset', { rot: [-0.14, 0, 0], pos: [0, crownPt[1], crownPt[2]] });
        const bandGeo = makeRoundedBox(L.headW * 0.86, 0.048 * S, 0.12 * S, 0.012 * S, { segments: 2, smoothness: 2.3, taper: 1.15 });
        crownGroup.add(markNamedPart(makeMesh('king_crown_band', bandGeo, matGold)));
        bandGeo.dispose();

        const spireSpecs = [
            { x: 0, h: 0.16 * S, w: 0.056 * S, tiltZ: 0, notched: false },
            { x: 0.088 * S, h: 0.115 * S, w: 0.040 * S, tiltZ: -0.26, notched: true },
            { x: -0.088 * S, h: 0.125 * S, w: 0.042 * S, tiltZ: 0.24, notched: false }
        ];
        for (let ci = 0; ci < spireSpecs.length; ci++) {
            const sp = spireSpecs[ci];
            const pts = sp.notched
                ? [[-sp.w * 0.5, 0], [sp.w * 0.5, 0], [sp.w * 0.34, sp.h * 0.62], [sp.w * 0.06, sp.h * 0.72], [-sp.w * 0.18, sp.h * 0.88], [-sp.w * 0.38, sp.h * 0.45]]
                : [[-sp.w * 0.5, 0], [sp.w * 0.5, 0], [sp.w * 0.22, sp.h * 0.68], [0, sp.h], [-sp.w * 0.22, sp.h * 0.68]];
            const spGeo = makeBeveledExtrude(pts, 0.024 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 });
            const spMesh = makeMesh(`crown_spire_${ci + 1}`, spGeo, matGold);
            spMesh.position.set(sp.x, 0.016 * S, 0.025 * S);
            spMesh.rotation.z = sp.tiltZ;
            crownGroup.add(spMesh);
            spGeo.dispose();
        }
        const gemGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.85, scaleY: 1.25, scaleZ: 0.72 });
        const gemMesh = makeMesh('crown_venom_gem', gemGeo, matVenom);
        gemMesh.position.set(0, 0.062 * S, 0.055 * S);
        crownGroup.add(gemMesh);
        gemGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pRoot = makeBonePivot(`pincer_${side}_pivot`, bodyPivot, [sgn * (sFront.rx * 0.84), sFront.cy - 0.015 * S, L.halfL * 0.54], {
            role: 'pincer_arm', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-20, 20] }
        });
        markNamedPart(pRoot);

        const pArmEnd = [sgn * (0.28 * L.pScale), 0.02 * L.pScale, 0.26 * L.pScale];
        makeStrutBetween(`pedipalp_femur_${side}`, [0, 0, 0], pArmEnd, [0.062 * L.pScale, 0.056 * L.pScale], matChitin, {
            embed: 0.018 * S, radialSeg: 10, parent: pRoot
        });

        const shoulderCapGeo = makeSmoothBlob(0.088 * L.pScale, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.05, scaleY: 0.82, scaleZ: 1.15 });
        const shoulderCap = makeMesh(`pedipalp_shoulder_${side}`, shoulderCapGeo, armorTier >= 2 ? matGold : matDark);
        shoulderCap.position.set(sgn * 0.03 * L.pScale, 0.035 * L.pScale, 0.03 * L.pScale);
        pRoot.add(shoulderCap);
        shoulderCapGeo.dispose();

        const clawPivot = markNamedPart(makeBonePivot(`claw_${side}_pivot`, pRoot, pArmEnd, {
            role: 'pincer_claw', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-25, 25] }
        }));

        const clawHost = makeBoneOffset(clawPivot, `claw_pose_${side}`, [0.06, -sgn * 0.34, -sgn * 0.14], [0, 0, 0], { isPreview: false });

        if (side === 'r' && armorTier >= 1) {
            const cuffGeo = makeLatheProfile([
                [0, 0], [0.072 * L.pScale, 0], [0.078 * L.pScale, 0.045 * L.pScale], [0, 0.045 * L.pScale]
            ], 12);
            const cuff = makeMesh('royal_wrist_cuff_r', cuffGeo, matGold);
            cuff.rotation.x = Math.PI * 0.5;
            cuff.position.set(0, 0, 0.02 * L.pScale);
            clawHost.add(cuff);
            cuffGeo.dispose();
        }

        const manusGeo = makeSmoothBlob(0.145 * L.pScale, {
            wSeg: 12, hSeg: 10, amp: 0.06, scaleX: 0.92, scaleY: 0.78, scaleZ: 1.38
        });
        const manus = makeMesh(`chela_manus_${side}`, manusGeo, matChitin);
        manus.position.set(0, 0, 0.16 * L.pScale);
        clawHost.add(manus);
        manusGeo.dispose();

        if (armorTier >= 2) {
            const guardGeo = makeRoundedBox(0.19 * L.pScale, 0.045 * L.pScale, 0.24 * L.pScale, 0.015 * L.pScale, { segments: 2, smoothness: 2.3, taper: 0.85 });
            const guard = makeMesh(`chela_armor_${side}`, guardGeo, matGold);
            guard.position.set(sgn * 0.015 * L.pScale, 0.095 * L.pScale, 0.15 * L.pScale);
            clawHost.add(guard);
            guardGeo.dispose();

            const runeGeo = makeRoundedBox(0.044 * L.pScale, 0.022 * L.pScale, 0.095 * L.pScale, 0.008 * L.pScale, 1, 2.3);
            const rune = makeMesh(`chela_rune_${side}`, runeGeo, matVenom);
            rune.position.set(sgn * 0.015 * L.pScale, 0.112 * L.pScale, 0.16 * L.pScale);
            clawHost.add(rune);
            runeGeo.dispose();
        }

        const outerFingerPts = [
            [sgn * 0.055 * L.pScale, 0, 0.26 * L.pScale],
            [sgn * 0.095 * L.pScale, -0.01 * L.pScale, 0.42 * L.pScale],
            [sgn * 0.025 * L.pScale, -0.02 * L.pScale, 0.56 * L.pScale],
            [-sgn * 0.035 * L.pScale, -0.02 * L.pScale, 0.62 * L.pScale]
        ];
        const outerGeo = makeTaperedTube(outerFingerPts, [0.052 * L.pScale, 0.042 * L.pScale, 0.026 * L.pScale, 0.010 * L.pScale], 12, 8, { capEnds: true });
        clawHost.add(makeMesh(`chela_outer_finger_${side}`, outerGeo, matDark));
        outerGeo.dispose();

        const innerFingerPts = [
            [-sgn * 0.055 * L.pScale, -0.005 * L.pScale, 0.26 * L.pScale],
            [-sgn * 0.088 * L.pScale, -0.015 * L.pScale, 0.40 * L.pScale],
            [-sgn * 0.030 * L.pScale, -0.020 * L.pScale, 0.51 * L.pScale],
            [sgn * 0.020 * L.pScale, -0.020 * L.pScale, 0.56 * L.pScale]
        ];
        const innerGeo = makeTaperedTube(innerFingerPts, [0.044 * L.pScale, 0.035 * L.pScale, 0.022 * L.pScale, 0.009 * L.pScale], 10, 8, { capEnds: true });
        clawHost.add(makeMesh(`chela_inner_finger_${side}`, innerGeo, matStinger));
        innerGeo.dispose();
    }

    const legPairConfigs = [
        { idx: 1, zFrac: 0.30, zFan: 0.20 * S, reachX: 0.62 * S, kneeLift: 0.18 * S },
        { idx: 2, zFrac: 0.10, zFan: 0.06 * S, reachX: 0.68 * S, kneeLift: 0.20 * S },
        { idx: 3, zFrac: -0.10, zFan: -0.08 * S, reachX: 0.68 * S, kneeLift: 0.20 * S },
        { idx: 4, zFrac: -0.30, zFan: -0.22 * S, reachX: 0.64 * S, kneeLift: 0.18 * S }
    ];
    let avgLegLength = 0;

    for (const cfg of legPairConfigs) {
        const zLeg = L.len * cfg.zFrac;
        const sLeg = torsoSpec.evalAtZ(zLeg);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const coxaPos = [sgn * (sLeg.rx * 0.78), sLeg.cy - sLeg.ry * 0.26, zLeg];
            const kneePos = [sgn * (sLeg.rx + cfg.reachX * 0.54), sLeg.cy + cfg.kneeLift, zLeg + cfg.zFan * 0.55];
            const footPos = [sgn * (sLeg.rx + cfg.reachX), -L.hipY + 0.018 * S, zLeg + cfg.zFan];

            const leg = buildMechanicalLeg(`leg_${side}${cfg.idx}`, bodyPivot, {
                coxaPos, kneePos, footPos,
                includeFemurPivot: true, includeAnklePivot: false,
                coxaAxes: ['y', 'z'],
                coxaLimitsDeg: { y: [-24, 24], z: [-18, 22] },
                femurLimitsDeg: { z: [-32, 28] },
                kneeLimitsDeg: { z: [-35, 35] }
            });
            avgLegLength += leg.legLength / 8;

            const coxaGeo = makeSmoothBlob(L.rCoxa, { wSeg: 8, hSeg: 6, amp: 0.06 });
            leg.coxaPivot.add(makeMesh(`leg_coxa_${side}${cfg.idx}`, coxaGeo, matDark));
            coxaGeo.dispose();

            makeStrutBetween(`leg_femur_${side}${cfg.idx}`, [0, 0, 0], leg.femurEndLocal, [L.rFemur * 1.12, L.rFemur * 0.88], matChitin, {
                embed: 0.016 * S, radialSeg: 8, parent: leg.femurHost
            });

            const kneeGeo = makeSmoothBlob(L.rKnee, { wSeg: 8, hSeg: 6, amp: 0.07 });
            leg.kneePivot.add(makeMesh(`leg_knee_${side}${cfg.idx}`, kneeGeo, armorTier >= 2 ? matGold : matDark));
            kneeGeo.dispose();

            makeStrutBetween(`leg_tibia_${side}${cfg.idx}`, [0, 0, 0], leg.footEndLocal, [L.rTibia * 1.18, L.rTibia * 0.52], matDark, {
                embed: 0.014 * S, radialSeg: 7, parent: leg.kneePivot
            });

            const tipGeo = makeLatheProfile([
                [0, -0.022 * S], [0.018 * S, 0], [0.024 * S, 0.032 * S], [0, 0.038 * S]
            ], 7);
            const tip = makeMesh(`leg_tarsus_${side}${cfg.idx}`, tipGeo, matStinger);
            tip.position.set(...leg.footEndLocal);
            leg.kneePivot.add(tip);
            tipGeo.dispose();
        }
    }

    const tailPts = [
        [0, 0, 0],
        [0, 0.10 * S, -0.26 * S],
        [0, 0.36 * S, -0.46 * S],
        [0, 0.72 * S, -0.40 * S],
        [0, 0.98 * S, -0.14 * S],
        [0, 1.02 * S, 0.16 * S]
    ];
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matChitin, {
        scale: S, style: 'terrestrial', name: 'scorp_metasoma_tail',
        zAttach: -L.halfL * 0.76,
        points: tailPts,
        radii: [0.135 * S, 0.118 * S, 0.102 * S, 0.088 * S, 0.076 * S, 0.062 * S],
        boneCount: 5, bonePrefix: 'tail', tubularSeg: 24, radialSeg: 10,
        limitsDeg: { x: [-28, 34], y: [-24, 24] }
    });
    for (let ti = 0; ti < tailRes.bones.length; ti++) {
        const tb = tailRes.bones[ti];
        registerJoint(tb, {
            role: 'tail_strike', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-28, 34], y: [-24, 24] }
        });
        if (armorTier >= 1 && ti < tailRes.bones.length - 1) {
            const segR = (0.125 - ti * 0.014) * S;
            const ringGeo = makeLatheProfile([
                [0, -0.026 * S], [segR * 1.06, -0.022 * S], [segR * 1.14, 0], [segR * 1.06, 0.022 * S], [0, 0.026 * S]
            ], 10);
            const ring = makeMesh(`tail_armor_ring_${ti + 1}`, ringGeo, armorTier >= 2 ? matGold : matDark);
            ring.rotation.x = Math.PI * 0.5 + (ti * 0.36);
            tb.add(ring);
            ringGeo.dispose();
        }
    }

    const telsonGeo = makeLatheProfile([
        [0, -0.03 * S], [0.065 * S, 0.01 * S], [0.112 * S, 0.09 * S], [0.098 * S, 0.19 * S], [0.048 * S, 0.25 * S], [0, 0.27 * S]
    ], 12);
    const telson = markNamedPart(makeMesh('scorp_venom_telson', telsonGeo, matChitin));
    telson.rotation.x = Math.PI * 0.56;
    telson.position.set(0, -0.01 * S, 0.01 * S);
    tailRes.tipBone.add(telson);
    telsonGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sacGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.72, scaleY: 0.85, scaleZ: 1.38 });
        const sac = makeMesh(`venom_gland_${side}`, sacGeo, matVenom);
        sac.position.set(sgn * 0.064 * S, -0.032 * S, 0.11 * S);
        tailRes.tipBone.add(sac);
        sacGeo.dispose();
    }

    const stingerPts = [
        [0, -0.055 * S, 0.22 * S],
        [0, -0.105 * S, 0.33 * S],
        [0, -0.215 * S, 0.36 * S],
        [0, -0.315 * S, 0.29 * S]
    ];
    const stingerGeo = makeTaperedTube(stingerPts, [0.042 * S, 0.028 * S, 0.016 * S, 0.004 * S], 12, 8, { capEnds: true });
    tailRes.tipBone.add(markNamedPart(makeMesh('scorp_aculeus_stinger', stingerGeo, matStinger)));
    stingerGeo.dispose();

    const dropGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.85 });
    const drop = makeMesh('stinger_venom_drop', dropGeo, matVenom);
    drop.position.set(0, -0.322 * S, 0.286 * S);
    tailRes.tipBone.add(drop);
    dropGeo.dispose();

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.042 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headPivot, [0, L.headH * 0.72, L.headLen * 0.24], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, -0.02 * S, 0.14 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('custom_stinger_fx', tailRes.tipBone, [0, -0.32 * S, 0.29 * S], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_trail'] });

    addAutoCollider(torsoMesh, { name: 'col_scorp_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z', pad: 0.04 * S });
    addAutoCollider(telson, { name: 'col_scorp_stinger', type: 'sphere', parentNode: tailRes.tipBone, layer: 'creature', pad: 0.05 * S });

    const rJitter = rand();
    void rJitter;

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(avgLegLength.toFixed(4)),
            frontLegLength: Number(avgLegLength.toFixed(4)),
            rearLegLength: Number(avgLegLength.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontLegZ - L.rearLegZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            stridePhaseCount: 4
        }
    });
}