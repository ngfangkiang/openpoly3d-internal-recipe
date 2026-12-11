// Asset: manticore | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Mythic winged lion-scorpion apex beast with articulated bat-dragon wings, shaggy mane, and curved venomous stinger tail.
export const meta = {
    id: 'manticore',
    name: 'Manticore',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_sockets', 'boss_creature', 'flying_predator'],
    sceneTags: ['manticore', 'mythic', 'monster', 'lion', 'scorpion', 'winged', 'fantasy', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_tawny', options: ['crimson_tawny', 'obsidian_dread', 'gilded_sand'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.36, min: 1.20, max: 1.54, step: 0.06 },
        wingFold: { type: 'number', group: 'structure', default: 0.25, min: 0.0, max: 0.85, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Manticore', values: { colorway: 'crimson_tawny', accentColor: '', bodyLength: 1.36, wingFold: 0.25, armorTier: 1, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stalking Cub', values: { colorway: 'gilded_sand', accentColor: '', bodyLength: 1.20, wingFold: 0.75, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Imperial War Manticore', values: { colorway: 'crimson_tawny', accentColor: '#FF9E2C', bodyLength: 1.54, wingFold: 0.05, armorTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Venom Dread Manticore', values: { colorway: 'obsidian_dread', accentColor: '#00E5FF', bodyLength: 1.40, wingFold: 0.15, armorTier: 2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Desert Stalker', values: { colorway: 'gilded_sand', accentColor: '#FF3B6B', bodyLength: 1.32, wingFold: 0.60, armorTier: 2, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['chimera_beast', 'gryphon_mount', 'dungeon_stone_altar', 'venom_fang_dagger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeStrutBetween, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
        buildCreatureFacialFeatures, buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff,
        buildSaddleBedroll, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeBackMountWingChain, makeSkinnedWingMembrane,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeCurvedPatch,
        blendSeamNormals, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_tawny', 'obsidian_dread', 'gilded_sand'], 'crimson_tawny');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.20, 1.54, 1.36);
    const wingFold = clamp(options.wingFold, 0.0, 0.85, 0.25);
    const armorTier = clampInt(options.armorTier, 0, 3, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, wingFold, armorTier, nightMode, scale: S });

    const PALETTES = {
        crimson_tawny: {
            coat: '#B44B2A', belly: '#E8C59B', mane: '#3B1D14', wingMem: '#6E2622',
            chitin: '#4A1E24', horn: '#D9C7A7', leather: '#5A3620', armor: '#D4A24C',
            dark: '#261816', venom: '#62FF3B'
        },
        obsidian_dread: {
            coat: '#2E323C', belly: '#5C6373', mane: '#181A22', wingMem: '#3E2338',
            chitin: '#1F232C', horn: '#B8B0A4', leather: '#332422', armor: '#96A3B3',
            dark: '#14161B', venom: '#00E5FF'
        },
        gilded_sand: {
            coat: '#C98A42', belly: '#F2DCB5', mane: '#5E341A', wingMem: '#7B3C26',
            chitin: '#5E3824', horn: '#E6D8BA', leather: '#6B4226', armor: '#E0B24F',
            dark: '#2F1F16', venom: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_tawny;
    const venomHex = resolveHex(accentColor, pal.venom);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.30 * S,
        chestRy: 0.33 * S,
        hipY: 0.82 * S,
        frontZ: bodyLength * 0.32 * S,
        rearZ: -bodyLength * 0.33 * S,
        wingZ: bodyLength * 0.14 * S,
        saddleZ: -0.06 * S,
        headLen: 0.42 * S,
        neckH: 0.36 * S,
        neckFwd: 0.28 * S,
        humerusLen: 0.54 * S,
        radiusLen: 0.68 * S,
        manusLen: 0.52 * S
    });

    const matCoat = makeMat('mat_manticore_coat', 'organic_skin', { color: pal.coat, roughness: 0.56, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matBelly = makeMat('mat_manticore_belly', 'organic_skin', { color: pal.belly, roughness: 0.62, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matMane = makeMat('mat_manticore_mane', 'cloth_accent', { color: pal.mane, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matWingMem = makeMat('mat_manticore_wing_mem', 'secondary_trim', {
        color: pal.wingMem, roughness: 0.64, metalness: 0.03, side: THREE.DoubleSide, microKind: 'leather'
    });
    const matChitin = makeMat('mat_manticore_chitin', 'primary_surface', { color: pal.chitin, roughness: 0.42, metalness: 0.08, microKind: 'scales' });
    const matHorn = makeMat('mat_manticore_horn', 'stone_mineral', { color: pal.horn, roughness: 0.50, metalness: 0.04, microKind: 'horn_bone' });
    const matLeather = makeMat('mat_manticore_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matArmor = makeMat('mat_manticore_armor', 'metal_hardware', { color: pal.armor, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matDark = makeMat('mat_manticore_dark', 'secondary_trim', { color: pal.dark, roughness: 0.86, metalness: 0.02 });
    const matVenom = makeMat('mat_manticore_venom', 'emissive_core', {
        color: venomHex, roughness: 0.12, metalness: 0.10,
        emissive: venomHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: venomHex, dayEmissiveIntensity: 0.25,
        nightEmissive: venomHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_tawny;
        const vHex = rHex(applied.accentColor, p.venom);
        if (matByName.mat_manticore_coat) matByName.mat_manticore_coat.color.set(p.coat);
        if (matByName.mat_manticore_belly) matByName.mat_manticore_belly.color.set(p.belly);
        if (matByName.mat_manticore_mane) matByName.mat_manticore_mane.color.set(p.mane);
        if (matByName.mat_manticore_wing_mem) matByName.mat_manticore_wing_mem.color.set(p.wingMem);
        if (matByName.mat_manticore_chitin) matByName.mat_manticore_chitin.color.set(p.chitin);
        if (matByName.mat_manticore_horn) matByName.mat_manticore_horn.color.set(p.horn);
        if (matByName.mat_manticore_leather) matByName.mat_manticore_leather.color.set(p.leather);
        if (matByName.mat_manticore_armor) matByName.mat_manticore_armor.color.set(p.armor);
        if (matByName.mat_manticore_dark) matByName.mat_manticore_dark.color.set(p.dark);
        if (matByName.mat_manticore_venom) {
            matByName.mat_manticore_venom.color.set(vHex);
            setDayEmissive(matByName.mat_manticore_venom, vHex, 0.25);
            setNightEmissive(matByName.mat_manticore_venom, vHex, 1.45);
        }
    });

    // ---- 1. Root & Leonine Anatomical Torso ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));
    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.78, 0.92, 0.05 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.06,
        sternalKeel: 0.14,
        bellyFlat: 0.08,
        muscleProfile: { pectoralBulge: 0.16, ribFluting: 0.08, flankTuck: 0.14, haunchFlare: 0.16 }
    });
    const torsoMesh = markNamedPart(makeMesh('manticore_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 22, radialSeg: 18 }), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);
    const sWing = torsoSpec.evalAtZ(L.wingZ);

    // Ventral countershaded belly fur patches (strictly within [-0.72*halfL, +0.72*halfL])
    for (let i = 0; i < 4; i++) {
        const zP = (-0.54 + i * 0.36) * L.halfL;
        const sl = torsoSpec.evalAtZ(zP);
        const bellyGeo = makeCurvedPatch(sl.rx * 1.18, 0.24 * S, 0.016 * S, 1.8 / S, 0.3 / S, { segX: 6, segY: 3, oval: 0.72 });
        const bellyPatch = makeMesh(`manticore_belly_patch_${i}`, bellyGeo, matBelly);
        bellyPatch.position.set(0, sl.botY + 0.018 * S, zP);
        bellyPatch.rotation.set(Math.PI * 0.5, 0, 0);
        bodyPivot.add(bellyPatch);
        bellyGeo.dispose();
    }

    // Static muscular scapula & haunch volumes on bodyPivot with normal blending
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.72, scaleY: 1.18, scaleZ: 1.24, seed: sgn > 0 ? 11 : 23 });
        const scapMesh = makeMesh(`manticore_scapula_${side}`, scapGeo, matCoat);
        scapMesh.position.set(sgn * (sFront.rx * 0.76), sFront.cy + 0.02 * S, L.frontZ - 0.02 * S);
        bodyPivot.add(scapMesh);
        scapMesh.updateMatrix();
        blendSeamNormals(scapMesh, scapMesh.matrix, torsoMesh, torsoMesh.matrix, 0.09 * S);
        scapGeo.dispose();

        const haunchGeo = makeSmoothBlob(0.15 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.76, scaleY: 1.14, scaleZ: 1.28, seed: sgn > 0 ? 31 : 47 });
        const haunchMesh = makeMesh(`manticore_haunch_${side}`, haunchGeo, matCoat);
        haunchMesh.position.set(sgn * (sRear.rx * 0.74), sRear.cy - 0.01 * S, L.rearZ + 0.02 * S);
        bodyPivot.add(haunchMesh);
        haunchMesh.updateMatrix();
        blendSeamNormals(haunchMesh, haunchMesh.matrix, torsoMesh, torsoMesh.matrix, 0.09 * S);
        haunchGeo.dispose();
    }

    // Dorsal spine fur/chitin ridge (respecting |z - L.saddleZ| > 0.14 * S clearance)
    const ridgeZs = [0.60, 0.42, -0.44, -0.62];
    const ridgeTuftGeo = makeLatheProfile([[0, 0], [0.030 * S, 0.02 * S], [0.022 * S, 0.08 * S], [0.008 * S, 0.13 * S], [0, 0.145 * S]], 7);
    for (let i = 0; i < ridgeZs.length; i++) {
        const zR = ridgeZs[i] * L.halfL;
        const pt = torsoSpec.evalSurfaceAt(zR, 0, -0.014 * S);
        const tuft = makeMesh(`manticore_dorsal_tuft_${i}`, ridgeTuftGeo, i < 2 ? matMane : matChitin);
        tuft.position.set(...pt);
        tuft.rotation.set(-0.58 + (rand() - 0.5) * 0.08, 0, (rand() - 0.5) * 0.06);
        bodyPivot.add(tuft);
    }
    ridgeTuftGeo.dispose();

    // ---- 2. Neck, Lush 360-Degree Lion Mane & Fierce Horned Feline Head ----
    const headSpec = {
        headProfile: 'feline',
        headLen: L.headLen,
        craniumW: 0.25 * S,
        craniumH: 0.24 * S,
        snoutW: 0.145 * S,
        snoutH: 0.125 * S,
        snoutDrop: 0.025 * S,
        browRidge: 0.14,
        cheekboneFlare: 0.14
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S, name: 'manticore_neck',
        zNeck: L.halfL * 0.82, neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.18 * S, rMid: 0.15 * S, rTip: 0.115 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    // Shaggy multi-ring lion mane via neckRes.evalNeckSurfaceAt (never +Y on tipBone)
    const maneLockGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0.03 * S], [0.052 * S, 0.11 * S], [0.028 * S, 0.21 * S], [0.008 * S, 0.27 * S], [0, 0.29 * S]
    ], 7);
    const maneRings = [
        { u: 0.22, angles: [0, 0.65, -0.65, 1.35, -1.35, 2.15, -2.15, Math.PI], sc: 1.15 },
        { u: 0.56, angles: [0, 0.58, -0.58, 1.25, -1.25, 2.05, -2.05, Math.PI], sc: 0.96 }
    ];
    let maneIdx = 0;
    for (const ring of maneRings) {
        for (const ang of ring.angles) {
            const info = neckRes.evalNeckSurfaceAt(ring.u, ang, -0.024 * S);
            const lock = makeMesh(`manticore_mane_lock_${maneIdx++}`, maneLockGeo, matMane);
            lock.position.set(...info.localPos);
            const flarePitch = -1.15 + Math.cos(ang) * 0.18;
            lock.rotation.set(info.rotX + flarePitch, Math.sin(ang) * 0.42, -Math.sin(ang) * 0.65);
            lock.scale.set(ring.sc, ring.sc * (0.94 + rand() * 0.14), ring.sc * 0.85);
            info.bone.add(lock);
        }
    }
    maneLockGeo.dispose();

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-45, 45], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('manticore_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(
        headSpec, headMesh, headPivot,
        { skin: matCoat, trim: matMane, horn: matChitin, trimDark: matDark, teeth: matHorn },
        {
            faceHost: headOffset, archetypeRole: 'feline',
            irisColor: venomHex, pupilShape: 'slit',
            browFierceness: 0.88, hasArticulatedJaw: true, jawOpenRatio: 0.14, fangPairs: 2
        }
    );

    // Swept-back curved horns + Hero Asymmetric Accent #1 (twin brass rings on left horn only)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hBase = evalCreatureHeadPoint(headSpec, 0.26, sgn * 34, -0.014 * S);
        const hornPts = [
            hBase,
            [hBase[0] + sgn * 0.055 * S, hBase[1] + 0.095 * S, hBase[2] - 0.06 * S],
            [hBase[0] + sgn * 0.095 * S, hBase[1] + 0.155 * S, hBase[2] - 0.17 * S],
            [hBase[0] + sgn * 0.080 * S, hBase[1] + (side === 'r' ? 0.175 : 0.215) * S, hBase[2] - (side === 'r' ? 0.23 : 0.27) * S]
        ];
        const hornRadii = [0.036 * S, 0.026 * S, 0.016 * S, side === 'r' ? 0.011 * S : 0.004 * S];
        const hornGeo = makeTaperedTube(hornPts, hornRadii, 12, 8, { capEnds: true });
        headOffset.add(markNamedPart(makeMesh(`manticore_horn_${side}`, hornGeo, matHorn)));
        hornGeo.dispose();

        if (side === 'l') {
            for (let k = 0; k < 2; k++) {
                const rGeo = makeLatheProfile([[0, -0.008 * S], [0.031 * S, -0.008 * S], [0.031 * S, 0.008 * S], [0, 0.008 * S]], 10);
                const ring = makeMesh(`manticore_horn_ring_l_${k}`, rGeo, matArmor);
                ring.position.set(
                    hBase[0] + sgn * (0.048 + k * 0.020) * S,
                    hBase[1] + (0.084 + k * 0.034) * S,
                    hBase[2] - (0.052 + k * 0.046) * S
                );
                ring.rotation.set(-0.78, 0, -sgn * 0.42);
                headOffset.add(ring);
                rGeo.dispose();
            }
        }

        // Rounded feline ears
        const eBase = evalCreatureHeadPoint(headSpec, 0.18, sgn * 64, -0.012 * S);
        const earGeo = makeSmoothBlob(0.048 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.72, scaleY: 1.15, scaleZ: 0.48, seed: sgn > 0 ? 5 : 9 });
        const earMesh = makeMesh(`manticore_ear_${side}`, earGeo, matCoat);
        earMesh.position.set(eBase[0] + sgn * 0.012 * S, eBase[1] + 0.028 * S, eBase[2] - 0.01 * S);
        earMesh.rotation.set(-0.24, sgn * 0.35, -sgn * 0.38);
        headOffset.add(earMesh);
        earGeo.dispose();

        // Cheek ruff tufts framing the lion face
        const cBase = evalCreatureHeadPoint(headSpec, 0.36, sgn * 102, -0.012 * S);
        const cheekGeo = makeLatheProfile([[0, 0], [0.042 * S, 0.03 * S], [0.028 * S, 0.10 * S], [0, 0.15 * S]], 7);
        const cheekMesh = makeMesh(`manticore_cheek_ruff_${side}`, cheekGeo, matMane);
        cheekMesh.position.set(...cBase);
        cheekMesh.rotation.set(-0.92, sgn * 0.55, -sgn * 1.18);
        headOffset.add(cheekMesh);
        cheekGeo.dispose();
    }

    // Brow rune gem & conformed head armor (armorTier >= 2)
    if (armorTier >= 2) {
        headOffset.add(markNamedPart(makeMesh(
            'manticore_chamfron',
            makeConformedHeadArmor(headSpec, { clearance: 0.013 * S, thickness: 0.010 * S, spanAngleDeg: 70, tStart: 0.18, tEnd: 0.88 }),
            matArmor
        )));
    }
    const browPt = evalCreatureHeadPoint(headSpec, 0.36, 0, (armorTier >= 2 ? 0.032 : 0.008) * S);
    const browGemGeo = makeRoundedBox(0.034 * S, 0.044 * S, 0.022 * S, 0.008 * S, 1, 2.4);
    const browGem = makeMesh('manticore_brow_gem', browGemGeo, matVenom);
    browGem.position.set(...browPt);
    browGem.rotation.set(-0.32, 0, 0);
    headOffset.add(browGem);
    browGemGeo.dispose();

    // ---- 3. Four Muscular Digitigrade Lion Legs & Feline Paws ----
    const deg = Math.PI / 180;
    let frontLegLen = L.hipY - 0.05 * S;
    let rearLegLen = L.hipY - 0.05 * S;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 11 : -20;
        const lowerX = isFront ? -15 : 40;
        const ankleX = isFront ? 4 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.055 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.118 : 0.125) * S,
                rJoint: 0.078 * S,
                rEnd: 0.058 * S,
                chubbyFlare: 0.18,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.72), originY, zPos],
                restAngleXDeg: restX,
                lowerBendXDeg: lowerX,
                ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'feline_paw', { primary: matCoat, claw: matHorn, pad: matDark }, { scale: S * 1.08 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            if (isFront && armorTier >= 2) {
                const cuffGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.80,
                    clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
                });
                leg.lowerAttachFrame.add(makeMesh(`manticore_vambrace_${side}`, cuffGeo, matArmor));
                cuffGeo.dispose();
            }
        }
    }

    // ---- 4. Articulated Bat-Dragon Wings (makeBackMountWingChain + makeSkinnedWingMembrane) ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const chain = makeBackMountWingChain(side, bodyPivot, {
            space: 'creature_body',
            wingType: 'bat_dragon',
            scale: S,
            scapulaPos: [sgn * (sWing.rx * 0.76), sWing.topY - 0.035 * S, L.wingZ],
            flankAnchorInHub: [sgn * (sMid.rx * 0.88), sMid.cy + 0.02 * S, L.saddleZ - 0.18 * S],
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount: wingFold
        });

        makeStrutBetween(`wing_humerus_${side}`, [0, 0, 0], chain.humerusEndLocal, [0.044 * S, 0.034 * S], matCoat, { embed: 0.02 * S, radialSeg: 8, parent: chain.shoulderHost });
        makeStrutBetween(`wing_radius_${side}`, [0, 0, 0], chain.radiusEndLocal, [0.034 * S, 0.024 * S], matCoat, { embed: 0.018 * S, radialSeg: 8, parent: chain.elbowHost });
        makeStrutBetween(`wing_manus_${side}`, [0, 0, 0], chain.manusEndLocal, [0.024 * S, 0.012 * S], matChitin, { embed: 0.015 * S, radialSeg: 7, parent: chain.wristHost });

        // Hooked wing-thumb claw at wrist knuckle
        const thumbClawGeo = makeTaperedTube(
            [[0, 0, 0], [sgn * 0.035 * S, 0.065 * S, 0.055 * S], [sgn * 0.028 * S, 0.095 * S, 0.115 * S]],
            [0.022 * S, 0.014 * S, 0.004 * S], 8, 7, { capEnds: true }
        );
        chain.wristHost.add(makeMesh(`wing_thumb_claw_${side}`, thumbClawGeo, armorTier >= 3 ? matArmor : matHorn));
        thumbClawGeo.dispose();

        // Finger spars (skip isLeadingEdge to prevent duplicate wing_manus)
        for (let f = 0; f < chain.fingerSparsInWrist.length; f++) {
            const spar = chain.fingerSparsInWrist[f];
            if (spar.isLeadingEdge) continue;
            makeStrutBetween(`wing_finger_${side}_${f}`, spar.start, spar.end, [0.016 * S, 0.007 * S], matChitin, { embed: 0.012 * S, radialSeg: 6, parent: chain.wristHost });
        }

        makeSkinnedWingMembrane(`manticore_wing_mem_${side}`, chain.fingerCurves, chain.boneChain, matWingMem, {
            scallopDepth: 0.24,
            camber: 0.038,
            billow: 0.024,
            curvesInRootBoneSpace: true,
            parent: bodyPivot,
            receiveShadow: false
        });
    }

    // ---- 5. Iconic Arched Scorpion Tail, Chitin Carapace & Venomous Stinger ----
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matChitin, {
        scale: S,
        style: 'terrestrial',
        name: 'manticore_scorpion_tail',
        zAttach: -L.halfL * 0.80,
        points: [
            [0, 0, 0],
            [0, 0.24 * S, -0.34 * S],
            [0, 0.64 * S, -0.44 * S],
            [0, 0.90 * S, -0.18 * S]
        ],
        radii: [0.072 * S, 0.062 * S, 0.054 * S, 0.042 * S],
        boneCount: 3,
        bonePrefix: 'tail',
        tubularSeg: 18,
        radialSeg: 10
    });
    for (let i = 0; i < tailRes.bones.length; i++) {
        const tb = tailRes.bones[i];
        registerJoint(tb, {
            role: 'tail_strike', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-35, 45], y: [-35, 35] }
        });
        // Armored scorpion chitin carapace plates on each tail segment
        const plateW = (0.12 - i * 0.015) * S;
        const plateH = (0.055 - i * 0.006) * S;
        const plateGeo = makeRoundedBox(plateW, plateH, 0.14 * S, 0.014 * S, 1, 2.4);
        const plate = makeMesh(`manticore_tail_plate_${i}`, plateGeo, i === 2 && armorTier >= 3 ? matArmor : matChitin);
        plate.position.set(0, 0.036 * S, -0.02 * S);
        plate.rotation.set(0.28 + i * 0.22, 0, 0);
        tb.add(plate);
        plateGeo.dispose();
    }

    // Venomous telson bulb + twin glowing venom sacs + razor-curved stinger on tailRes.tipBone at [0,0,0]
    const bulbGeo = makeSmoothBlob(0.088 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.92, scaleY: 0.88, scaleZ: 1.28, seed: 73 });
    const bulbMesh = markNamedPart(makeMesh('manticore_telson_bulb', bulbGeo, matChitin));
    bulbMesh.position.set(0, 0.01 * S, 0.02 * S);
    tailRes.tipBone.add(bulbMesh);
    bulbGeo.dispose();

    const sacGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.85, scaleY: 0.9, scaleZ: 1.35, seed: 19 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sac = makeMesh(`manticore_venom_sac_${side}`, sacGeo, matVenom);
        sac.position.set(sgn * 0.054 * S, 0.018 * S, 0.028 * S);
        tailRes.tipBone.add(sac);
    }
    sacGeo.dispose();

    const stingerGeo = makeTaperedTube(
        [[0, 0.015 * S, 0.08 * S], [0, 0.02 * S, 0.20 * S], [0, -0.045 * S, 0.29 * S], [0, -0.115 * S, 0.31 * S]],
        [0.036 * S, 0.024 * S, 0.012 * S, 0.003 * S], 12, 8, { capEnds: true }
    );
    tailRes.tipBone.add(markNamedPart(makeMesh('manticore_stinger_blade', stingerGeo, matHorn)));
    stingerGeo.dispose();

    const venomTipGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, scaleX: 0.8, scaleY: 1.3, scaleZ: 0.8 });
    const venomTip = makeMesh('manticore_stinger_venom_drop', venomTipGeo, matVenom);
    venomTip.position.set(0, -0.112 * S, 0.308 * S);
    tailRes.tipBone.add(venomTip);
    venomTipGeo.dispose();

    // ---- 6. Armor Tiers & Hero Asymmetric Accent #2 (Flank Trophy Pack) ----
    if (armorTier >= 1) {
        const collarGeo = makeLatheProfile([
            [0.14 * S, -0.04 * S], [0.215 * S, -0.04 * S], [0.228 * S, 0.0], [0.212 * S, 0.04 * S], [0.14 * S, 0.04 * S]
        ], 14);
        const collar = markNamedPart(makeMesh('manticore_war_collar', collarGeo, matLeather));
        collar.position.set(0, 0.05 * S, 0.02 * S);
        collar.rotation.set(0.55, 0, 0);
        neckRes.bones[0].add(collar);
        collarGeo.dispose();

        const spikeGeo = makeLatheProfile([[0, 0], [0.018 * S, 0.006 * S], [0.008 * S, 0.035 * S], [0, 0.052 * S]], 6);
        for (let k = 0; k < 6; k++) {
            const a = (k / 6) * Math.PI * 2;
            const sp = makeMesh(`manticore_collar_spike_${k}`, spikeGeo, matArmor);
            sp.position.set(Math.sin(a) * 0.218 * S, 0.05 * S + Math.cos(a) * 0.06 * S, 0.02 * S + Math.cos(a) * 0.18 * S);
            sp.rotation.set(Math.cos(a) * 1.1, 0, -Math.sin(a) * 1.2);
            neckRes.bones[0].add(sp);
        }
        spikeGeo.dispose();

        // Hero Asymmetric Accent #2: Conformed battle-trophy pack on right flank
        buildSaddleBedroll('manticore_flank_pack_r', torsoSpec, { cloth: matWingMem, strap: matLeather, buckle: matArmor }, {
            scale: S, zCenter: L.saddleZ - 0.16 * S, placement: 'flank_longitudinal', side: 'r',
            radius: 0.055 * S, length: 0.24 * S, parent: bodyPivot
        });
    }

    if (armorTier >= 3) {
        bodyPivot.add(markNamedPart(makeMesh(
            'manticore_war_barding_pad',
            makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.20 * S, L.saddleZ + 0.16 * S, { thickness: 0.020 * S, clearance: 0.010 * S }),
            matArmor
        )));
    }

    // ---- 7. Sockets & Analytical Colliders ----
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.032 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, 0.15 * S, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthParent = (faceRes && faceRes.jawHost) ? faceRes.jawHost : headOffset;
    const mouthPos = (faceRes && faceRes.jawMouthAnchorLocal) ? faceRes.jawMouthAnchorLocal : [0, -0.05 * S, L.headLen * 0.78];
    addSocket('mouth_fx', mouthParent, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('custom_stinger_fx', tailRes.tipBone, [0, -0.115 * S, 0.31 * S], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_impact'] });

    addAutoCollider(animGroup, { name: 'col_manticore_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headOffset, { name: 'col_manticore_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

    const wingSpanEst = (L.chestRx * 1.52 + (L.humerusLen + L.radiusLen + L.manusLen) * 2 * (1 - wingFold * 0.55));
    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontLegLen + rearLegLen) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            wingSpan: Number(wingSpanEst.toFixed(4))
        }
    });
}