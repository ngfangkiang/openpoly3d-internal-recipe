// Asset: western_dragon | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Western Dragon: winged quadruped draconic mount with bat_dragon skinned wings, articulated jaw, countershaded scales & tiered rider barding.

export const meta = {
    id: 'western_dragon',
    name: 'Western Dragon',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'flying_mount', 'equippable_sockets'],
    sceneTags: ['dragon', 'western_dragon', 'wyrm', 'mount', 'fantasy', 'winged', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_wyrm', options: ['crimson_wyrm', 'emerald_drake', 'obsidian_elder'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingFold: { type: 'number', group: 'proportion', default: 0.15, min: 0.0, max: 0.75, step: 0.05 },
        hornScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.4, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Wyrm', values: { colorway: 'crimson_wyrm', accentColor: '', wingFold: 0.15, hornScale: 1.0, armorTier: 1, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Young Drake', values: { colorway: 'emerald_drake', accentColor: '', wingFold: 0.65, hornScale: 0.75, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Armored Elder Wyrm', values: { colorway: 'obsidian_elder', accentColor: '#FF9E2C', wingFold: 0.0, hornScale: 1.35, armorTier: 3, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Volcanic Nightfury', values: { colorway: 'obsidian_elder', accentColor: '#00E5FF', wingFold: 0.25, hornScale: 1.15, armorTier: 2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Emerald Sky-Mount', values: { colorway: 'emerald_drake', accentColor: '#FF9E2C', wingFold: 0.40, hornScale: 1.10, armorTier: 2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['dragon_rider_knight', 'dragonfire_lance', 'volcanic_lair_arch', 'dragon_egg_clutch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween,
        makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeBackMountWingChain, makeSkinnedWingMembrane,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll,
        makeSkinnedLimb, makeConformedLimbCuff, makeSculptedPawOrHoof,
        makeCurvedPatch, makeTaperedTube, makeBeveledExtrude, makeRoundedBox, makeSmoothBlob,
        blendSeamNormals, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_wyrm', 'emerald_drake', 'obsidian_elder'], 'crimson_wyrm');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingFold = clamp(options.wingFold, 0.0, 0.75, 0.15);
    const hornScale = clamp(options.hornScale, 0.75, 1.4, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, wingFold, hornScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        crimson_wyrm: {
            scales: '#A62828', belly: '#DEC293', membrane: '#C8563A', horn: '#E6DAC4',
            leather: '#5A3A22', armor: '#D4A24C', iron: '#3A414A', gum: '#5C2228', ember: '#FF9E2C'
        },
        emerald_drake: {
            scales: '#2A6F4E', belly: '#D6D0A4', membrane: '#4A8C64', horn: '#E2D8C0',
            leather: '#523822', armor: '#C9A24B', iron: '#384248', gum: '#4E242C', ember: '#7CFF5B'
        },
        obsidian_elder: {
            scales: '#2A2D36', belly: '#68625E', membrane: '#4A3644', horn: '#CFC6B8',
            leather: '#3B2820', armor: '#B8C4D0', iron: '#282C34', gum: '#4A1E28', ember: '#FF4B2B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_wyrm;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        len: 1.72 * S,
        halfL: 0.86 * S,
        chestRx: 0.34 * S,
        chestRy: 0.36 * S,
        hipY: 0.86 * S,
        frontZ: 0.50 * S,
        rearZ: -0.52 * S,
        wingZ: 0.28 * S,
        saddleZ: -0.06 * S,
        neckH: 0.62 * S,
        neckFwd: 0.44 * S,
        headLen: 0.52 * S,
        humerusLen: 0.62 * S,
        radiusLen: 0.78 * S,
        manusLen: 0.88 * S
    });

    const matScales = makeMat('mat_dragon_scales', 'organic_skin', {
        color: pal.scales, roughness: 0.50, metalness: 0.06, microKind: 'scales'
    });
    const matBelly = makeMat('mat_dragon_belly', 'secondary_trim', {
        color: pal.belly, roughness: 0.68, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matMembrane = makeMat('mat_dragon_membrane', 'cloth_accent', {
        color: pal.membrane, roughness: 0.62, metalness: 0.02, side: THREE.DoubleSide, microKind: 'leather'
    });
    const matHorn = makeMat('mat_dragon_horn', 'primary_surface', {
        color: pal.horn, roughness: 0.44, metalness: 0.05, microKind: 'horn_bone'
    });
    const matLeather = makeMat('mat_dragon_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matArmor = makeMat('mat_dragon_armor', 'metal_hardware', {
        color: pal.armor, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkIron = makeMat('mat_dragon_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matGum = makeMat('mat_dragon_gum', 'organic_skin', {
        color: pal.gum, roughness: 0.42, metalness: 0.02
    });
    const matEmber = makeMat('mat_dragon_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.10,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.25,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_wyrm;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_dragon_scales) matByName.mat_dragon_scales.color.set(p.scales);
        if (matByName.mat_dragon_belly) matByName.mat_dragon_belly.color.set(p.belly);
        if (matByName.mat_dragon_membrane) matByName.mat_dragon_membrane.color.set(p.membrane);
        if (matByName.mat_dragon_horn) matByName.mat_dragon_horn.color.set(p.horn);
        if (matByName.mat_dragon_leather) matByName.mat_dragon_leather.color.set(p.leather);
        if (matByName.mat_dragon_armor) matByName.mat_dragon_armor.color.set(p.armor);
        if (matByName.mat_dragon_iron) matByName.mat_dragon_iron.color.set(p.iron);
        if (matByName.mat_dragon_ember) {
            matByName.mat_dragon_ember.color.set(eHex);
            setDayEmissive(matByName.mat_dragon_ember, eHex, 0.25);
            setNightEmissive(matByName.mat_dragon_ember, eHex, 1.45);
        }
    });

    // ---- 1. Root & Anatomical Torso ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.78, 0.88, 0.05 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.08,
        sternalKeel: 0.16,
        bellyFlat: 0.08,
        muscleProfile: { pectoralBulge: 0.16, ribFluting: 0.08, flankTuck: 0.12, haunchFlare: 0.14 }
    });
    const torsoMesh = markNamedPart(makeMesh('dragon_torso', torsoSpec.makeTorsoGeo(), matScales));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);
    const sWing = torsoSpec.evalAtZ(L.wingZ);

    // Static scapula & haunch muscle masses on bodyPivot blended cleanly into torso
    torsoMesh.updateMatrix();
    for (const [tag, zPos, sSlice, rScale] of [['scapula', L.frontZ, sFront, 1.0], ['haunch', L.rearZ, sRear, 1.08]]) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const blobGeo = makeSmoothBlob(0.14 * S * rScale, {
                wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.2, scaleX: 0.72, scaleY: 1.08, scaleZ: 1.24, seed: tag === 'scapula' ? 11 : 23
            });
            const muscleMesh = makeMesh(`dragon_${tag}_${side}`, blobGeo, matScales);
            muscleMesh.position.set(sgn * (sSlice.rx * 0.76), sSlice.cy - sSlice.ry * 0.04, zPos);
            muscleMesh.updateMatrix();
            blendSeamNormals(muscleMesh, muscleMesh.matrix, torsoMesh, torsoMesh.matrix, 0.12 * S);
            bodyPivot.add(muscleMesh);
        }
    }

    // Ventral belly scutes (strictly inside [-0.85*halfL, +0.85*halfL])
    const scuteCount = 7;
    for (let i = 0; i < scuteCount; i++) {
        const t = i / (scuteCount - 1);
        const z = (-0.68 + t * 1.40) * L.halfL;
        const s = torsoSpec.evalAtZ(z);
        const scuteW = s.rx * 1.38;
        const scuteL = (L.len * 0.135);
        const patchGeo = makeCurvedPatch(scuteW, scuteL, 0.020 * S, 1.35 / Math.max(0.25, s.rx), 0.35, { segX: 6, segY: 3, oval: 0.25 });
        const scute = makeMesh(`dragon_belly_scute_${i}`, patchGeo, matBelly);
        scute.position.set(0, s.botY + 0.012 * S, z);
        scute.rotation.x = Math.PI * 0.5;
        bodyPivot.add(scute);
    }

    // Dorsal back spines (strictly excluding rider seat zone |z - L.saddleZ| <= 0.16 * S)
    const backSpineZs = [0.64, 0.44, 0.24, -0.34, -0.52, -0.70];
    for (let i = 0; i < backSpineZs.length; i++) {
        const z = backSpineZs[i] * L.halfL;
        if (Math.abs(z - L.saddleZ) <= 0.16 * S) continue;
        const s = torsoSpec.evalAtZ(z);
        const hSpine = (0.11 + (i < 3 ? 0.03 : 0.01)) * S * hornScale;
        const spinePts = [[0, -0.025 * S, 0], [0, hSpine * 0.55, -0.025 * S], [0, hSpine, -0.075 * S]];
        const spineGeo = makeTaperedTube(spinePts, [0.026 * S, 0.018 * S, 0.005 * S], 6, 6, { profile: 'ribbon', aspect: 1.55, normalHint: [0, 0, -1] });
        const spine = makeMesh(`dragon_back_spine_${i}`, spineGeo, matHorn);
        spine.position.set(0, s.topY - 0.006 * S, z);
        bodyPivot.add(spine);
    }

    // ---- 2. Neck, Dorsal Spines, Throat Scutes & Draconic Head ----
    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: 0.24 * S,
        craniumH: 0.21 * S,
        snoutW: 0.145 * S,
        snoutH: 0.125 * S,
        snoutDrop: 0.022 * S,
        browRidge: 0.16,
        orbitIndent: 0.12,
        cheekboneFlare: 0.14
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matScales, {
        scale: S,
        name: 'dragon_neck',
        zNeck: L.halfL * 0.82,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.175 * S,
        rMid: 0.132 * S,
        rTip: 0.096 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    for (let i = 0; i < 4; i++) {
        const u = 0.18 + i * 0.20;
        const info = neckRes.evalNeckAt(u, 0.008 * S);
        const hSp = (0.105 - i * 0.01) * S * hornScale;
        const spGeo = makeTaperedTube([[0, -0.022 * S, 0], [0, hSp * 0.55, -0.022 * S], [0, hSp, -0.068 * S]], [0.022 * S, 0.015 * S, 0.004 * S], 6, 6, {
            profile: 'ribbon', aspect: 1.5, normalHint: [0, 0, -1]
        });
        const spMesh = makeMesh(`dragon_neck_spine_${i}`, spGeo, matHorn);
        spMesh.position.set(...info.localPos);
        info.bone.add(spMesh);

        const throat = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.006 * S);
        const tPlateGeo = makeCurvedPatch(throat.radius * 1.45, 0.095 * S, 0.015 * S, 2.2 / Math.max(0.12, throat.radius), 0.25, { segX: 6, segY: 3, oval: 0.2 });
        const tPlate = makeMesh(`dragon_throat_scute_${i}`, tPlateGeo, matBelly);
        tPlate.position.set(...throat.localPos);
        tPlate.rotation.x = throat.rotX;
        throat.bone.add(tPlate);
    }

    // Glowing throat ember core vent (localized <= 10% accent)
    const throatCore = neckRes.evalNeckSurfaceAt(0.28, Math.PI, 0.012 * S);
    const emberVentGeo = makeRoundedBox(0.055 * S, 0.11 * S, 0.024 * S, 0.010 * S, 1, 2.4);
    const emberVent = makeMesh('dragon_throat_ember', emberVentGeo, matEmber);
    emberVent.position.set(...throatCore.localPos);
    emberVent.rotation.x = throatCore.rotX;
    throatCore.bone.add(emberVent);

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-50, 50], z: [-25, 25] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('dragon_head', makeCreatureHeadLoft(headSpec), matScales));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(
        headSpec,
        headMesh,
        headPivot,
        { skin: matScales, primary: matScales, trim: matBelly, horn: matHorn, teeth: matHorn, nostril: matDarkIron, gum: matGum, tongue: matEmber },
        {
            faceHost: headOffset,
            archetypeRole: 'draconic',
            irisColor: emberHex,
            pupilShape: 'slit',
            hasArticulatedJaw: true,
            fangPairs: 3,
            jawOpenRatio: nightMode ? 0.20 : 0.06
        }
    );

    // Sweeping twin main horns + secondary cheek horns + asymmetric left-horn brass band
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rootPt = evalCreatureHeadPoint(headSpec, 0.16, sgn * 36, -0.014 * S);
        const hLen = 0.44 * S * hornScale * (side === 'r' ? 0.94 : 1.0);
        const hornPts = [
            rootPt,
            [rootPt[0] + sgn * 0.075 * S * hornScale, rootPt[1] + 0.085 * S * hornScale, rootPt[2] - hLen * 0.38],
            [rootPt[0] + sgn * 0.145 * S * hornScale, rootPt[1] + 0.165 * S * hornScale, rootPt[2] - hLen * 0.78],
            [rootPt[0] + sgn * 0.175 * S * hornScale, rootPt[1] + 0.235 * S * hornScale, rootPt[2] - hLen * 1.06]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.036 * S * hornScale, 0.028 * S * hornScale, 0.018 * S * hornScale, 0.005 * S], 10, 8);
        headOffset.add(markNamedPart(makeMesh(`dragon_horn_${side}`, hornGeo, matHorn)));

        // Hero asymmetric brass trophy ring on left horn
        if (side === 'l') {
            const bandGeo = makeTaperedTube([hornPts[1], [
                (hornPts[1][0] + hornPts[2][0]) * 0.5,
                (hornPts[1][1] + hornPts[2][1]) * 0.5,
                (hornPts[1][2] + hornPts[2][2]) * 0.5
            ]], [0.033 * S * hornScale, 0.030 * S * hornScale], 4, 8);
            headOffset.add(makeMesh('dragon_horn_band_l', bandGeo, matArmor));
        }

        // Cheek & jaw sweep spikes
        const cheekPt = evalCreatureHeadPoint(headSpec, 0.22, sgn * 84, -0.010 * S);
        const cheekSpPts = [
            cheekPt,
            [cheekPt[0] + sgn * 0.055 * S * hornScale, cheekPt[1] - 0.012 * S, cheekPt[2] - 0.12 * S * hornScale],
            [cheekPt[0] + sgn * 0.085 * S * hornScale, cheekPt[1] - 0.020 * S, cheekPt[2] - 0.21 * S * hornScale]
        ];
        headOffset.add(makeMesh(`dragon_cheek_horn_${side}`, makeTaperedTube(cheekSpPts, [0.020 * S, 0.012 * S, 0.004 * S], 6, 6), matHorn));
    }

    // Nasal horn crest & glowing forehead crest gem (stepped clear of chamfron)
    const snoutCrestPt = evalCreatureHeadPoint(headSpec, 0.80, 0, -0.008 * S);
    const nasalHornGeo = makeTaperedTube([
        snoutCrestPt,
        [0, snoutCrestPt[1] + 0.045 * S * hornScale, snoutCrestPt[2] - 0.022 * S],
        [0, snoutCrestPt[1] + 0.075 * S * hornScale, snoutCrestPt[2] - 0.052 * S]
    ], [0.018 * S, 0.011 * S, 0.003 * S], 6, 6);
    headOffset.add(makeMesh('dragon_nasal_horn', nasalHornGeo, matHorn));

    const browPt = evalCreatureHeadPoint(headSpec, 0.28, 0, armorTier >= 2 ? 0.038 * S : 0.012 * S);
    const browGem = makeMesh('dragon_brow_gem', makeRoundedBox(0.034 * S, 0.026 * S, 0.048 * S, 0.008 * S, 1, 2.4), matEmber);
    browGem.position.set(...browPt);
    headOffset.add(browGem);

    if (armorTier >= 2) {
        headOffset.add(markNamedPart(makeMesh('dragon_chamfron', makeConformedHeadArmor(headSpec, {
            tStart: 0.24, tEnd: 0.84, clearance: 0.012 * S, thickness: 0.012 * S, spanAngleDeg: 72, crestHeight: 0.012 * S
        }), matArmor)));
    }

    // ---- 3. Quadruped Digitigrade Legs & Reptile Talons ----
    const deg = Math.PI / 180;
    const legMap = {};
    let frontLegLen = 0;
    let rearLegLen = 0;

    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 11 : -20;
        const lowerX = isFront ? -15 : 42;
        const ankleX = isFront ? 4 : -22;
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
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matScales, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.115 : 0.128) * S,
                rJoint: 0.074 * S,
                rEnd: 0.056 * S,
                chubbyFlare: 0.18,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.74), originY, zPos],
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
            legMap[`${prefix}${side}`] = leg;

            const talon = makeSculptedPawOrHoof(`talon_${prefix}${side}`, 'reptile_talon', {
                primary: matScales, claw: matHorn, pad: matBelly
            }, { scale: S * 1.12 });
            talon.position.set(...leg.footLocalPos);
            talon.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(talon);

            if (armorTier >= 3) {
                const vambraceGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.84, clearance: 0.014 * S, flareTop: 0.014 * S, flareBot: 0.008 * S, radialSeg: 10
                });
                leg.lowerAttachFrame.add(makeMesh(`dragon_vambrace_${prefix}${side}`, vambraceGeo, matArmor));
            }
        }
    }

    // ---- 4. Articulated Bat/Dragon Wings (Skinned Membrane + Finger Spars) ----
    const sRearFlank = torsoSpec.evalAtZ(-L.halfL * 0.56);
    let maxWingTipX = 0;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const chain = makeBackMountWingChain(side, bodyPivot, {
            space: 'creature_body',
            wingType: 'bat_dragon',
            scale: S,
            scapulaPos: [sgn * (sWing.rx * 0.66), sWing.topY - 0.055 * S, L.wingZ],
            flankAnchorInHub: [sgn * (sRearFlank.rx * 0.78), sRearFlank.cy + sRearFlank.ry * 0.14, -L.halfL * 0.56],
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount: wingFold
        });

        // Muscular wing shoulder collar
        const shoulderCollar = makeMesh(`wing_shoulder_cap_${side}`, makeSmoothBlob(0.088 * S, {
            wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.1, scaleY: 0.85, scaleZ: 1.2, seed: side === 'l' ? 31 : 37
        }), matScales);
        chain.shoulderHost.add(shoulderCollar);

        // Leading-edge wing arm spars
        makeStrutBetween(`wing_humerus_${side}`, [0, 0, 0], chain.humerusEndLocal, [0.056 * S, 0.044 * S], matScales, {
            embed: 0.018 * S, radialSeg: 8, parent: chain.shoulderHost
        });
        makeStrutBetween(`wing_radius_${side}`, [0, 0, 0], chain.radiusEndLocal, [0.042 * S, 0.032 * S], matScales, {
            embed: 0.015 * S, radialSeg: 8, parent: chain.elbowHost
        });
        makeStrutBetween(`wing_manus_${side}`, [0, 0, 0], chain.manusEndLocal, [0.028 * S, 0.012 * S], matHorn, {
            embed: 0.012 * S, radialSeg: 6, parent: chain.wristHost
        });

        // Wing thumb claw at wrist joint
        const thumbPts = [
            [0, 0, 0],
            [sgn * 0.02 * S, 0.055 * S * hornScale, 0.065 * S * hornScale],
            [sgn * 0.03 * S, 0.085 * S * hornScale, 0.125 * S * hornScale]
        ];
        chain.wristHost.add(makeMesh(`wing_thumb_claw_${side}`, makeTaperedTube(thumbPts, [0.020 * S, 0.013 * S, 0.004 * S], 6, 6), matHorn));

        // Finger phalange ribs (skip leading edge to prevent duplicate wing_manus)
        for (let fi = 0; fi < chain.fingerSparsInWrist.length; fi++) {
            const spar = chain.fingerSparsInWrist[fi];
            if (spar.isLeadingEdge) continue;
            makeStrutBetween(`wing_finger_${side}_${fi}`, spar.start, spar.end, [0.020 * S, 0.007 * S], matHorn, {
                embed: 0.010 * S, radialSeg: 6, parent: chain.wristHost
            });
        }

        // Skinned bat-dragon membrane
        makeSkinnedWingMembrane(`wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matMembrane, {
            parent: bodyPivot,
            scallopDepth: 0.22,
            camber: 0.036,
            billow: 0.024,
            curvesInRootBoneSpace: true,
            receiveShadow: false
        });

        const tipInHub = chain.jointPositionsInHub[3];
        if (tipInHub) maxWingTipX = Math.max(maxWingTipX, Math.abs(tipInHub[0]));

        if (armorTier >= 3) {
            const guardGeo = makeCurvedPatch(0.18 * S, 0.20 * S, 0.016 * S, 2.6, 1.4, { segX: 6, segY: 4, oval: 0.3 });
            const guard = makeMesh(`wing_guard_${side}`, guardGeo, matArmor);
            guard.position.set(sgn * 0.035 * S, 0.065 * S, 0.015 * S);
            guard.rotation.set(-Math.PI * 0.45, 0, sgn * -0.25);
            chain.shoulderHost.add(guard);
        }
    }

    // ---- 5. Skinned Tail & Spade Fin Ornament ----
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matScales, {
        scale: S,
        style: 'terrestrial',
        name: 'dragon_tail',
        points: [
            [0, 0, 0],
            [0, -0.05 * S, -0.46 * S],
            [0, -0.14 * S, -0.96 * S],
            [0, -0.04 * S, -1.52 * S]
        ],
        radii: [0.135 * S, 0.094 * S, 0.056 * S, 0.024 * S],
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (let i = 0; i < tailRes.bones.length; i++) {
        const b = tailRes.bones[i];
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-24, 28], y: [-38, 38] }
        });
        if (i < tailRes.bones.length - 1) {
            const tSpGeo = makeTaperedTube([[0, -0.015 * S, 0], [0, 0.075 * S * hornScale, -0.03 * S], [0, 0.105 * S * hornScale, -0.08 * S]], [0.018 * S, 0.012 * S, 0.004 * S], 5, 6);
            const tSp = makeMesh(`dragon_tail_spine_${i}`, tSpGeo, matHorn);
            tSp.position.set(0, (0.068 - i * 0.018) * S, -0.18 * S);
            b.add(tSp);
        }
    }

    // Spade tail blade mounted directly at [0, 0, 0] on tipBone (axis: 'y' already flat in XZ)
    const spW = 0.145 * S * hornScale;
    const spL = 0.30 * S * hornScale;
    const spadePts = [
        [0, 0.04 * S],
        [spW * 0.65, -spL * 0.18],
        [spW, -spL * 0.45],
        [spW * 0.42, -spL * 0.72],
        [0, -spL],
        [-spW * 0.42, -spL * 0.72],
        [-spW, -spL * 0.45],
        [-spW * 0.65, -spL * 0.18]
    ];
    const spadeMesh = markNamedPart(makeMesh('dragon_tail_spade', makeBeveledExtrude(spadePts, 0.018 * S, 0.006 * S, { axis: 'y' }), matMembrane));
    tailRes.tipBone.add(spadeMesh);
    const spadeRidge = makeMesh('dragon_tail_spade_ridge', makeTaperedTube([[0, 0, 0.03 * S], [0, 0.008 * S, -spL * 0.96]], [0.020 * S, 0.005 * S], 6, 6), matHorn);
    tailRes.tipBone.add(spadeRidge);

    // ---- 6. Rider Saddle, Asymmetric Bedroll, Pectoral Plate & Stirrups ----
    if (armorTier >= 1) {
        const saddlePad = markNamedPart(makeMesh('dragon_saddle', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.18 * S, L.saddleZ + 0.18 * S, {
            thickness: 0.024 * S, clearance: 0.008 * S, spanAngleDeg: 112
        }), matLeather));
        bodyPivot.add(saddlePad);

        // Pommel & cantle leather bolsters framing rider seat
        const pomPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.16 * S, 0, 0.024 * S);
        const pommel = makeMesh('dragon_saddle_pommel', makeRoundedBox(0.24 * S, 0.085 * S, 0.065 * S, 0.022 * S, 2, 2.4), matLeather);
        pommel.position.set(0, pomPt[1] + 0.018 * S, pomPt[2]);
        pommel.rotation.x = 0.24;
        bodyPivot.add(pommel);

        const cantPt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.16 * S, 0, 0.024 * S);
        const cantle = makeMesh('dragon_saddle_cantle', makeRoundedBox(0.26 * S, 0.095 * S, 0.065 * S, 0.024 * S, 2, 2.4), matLeather);
        cantle.position.set(0, cantPt[1] + 0.022 * S, cantPt[2]);
        cantle.rotation.x = -0.26;
        bodyPivot.add(cantle);

        // Hero asymmetric expedition bedroll on right flank behind saddle
        buildSaddleBedroll('dragon_bedroll_r', torsoSpec, { cloth: matMembrane, strap: matLeather, buckle: matArmor }, {
            scale: S, zCenter: L.saddleZ - 0.24 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });
    }

    if (armorTier >= 2) {
        const chestPt = torsoSpec.evalSurfaceAt(L.halfL * 0.74, Math.PI, 0.016 * S);
        const pecPlate = makeMesh('dragon_chest_barding', makeCurvedPatch(0.32 * S, 0.24 * S, 0.018 * S, 2.1, 1.2, { segX: 6, segY: 4, oval: 0.35 }), matArmor);
        pecPlate.position.set(0, chestPt[1] + 0.06 * S, chestPt[2] + 0.03 * S);
        pecPlate.rotation.x = 0.55;
        bodyPivot.add(pecPlate);
    }

    // ---- 7. Mandatory Sockets & Analytical Colliders ----
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.036 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.024 * S), sMid.cy + 0.05 * S, L.saddleZ + 0.05 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        if (armorTier >= 1) {
            const strap = makeMesh(`stirrup_strap_${side}`, makeRoundedBox(0.022 * S, 0.28 * S, 0.045 * S, 0.006 * S, 1, 2.4), matLeather);
            strap.position.set(0, -0.14 * S, 0);
            stPivot.add(strap);
            const iron = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.032 * S, 0.085 * S, 0.095 * S, 0.012 * S, 1, 2.6), matArmor);
            iron.position.set(0, -0.31 * S, 0);
            stPivot.add(iron);
        }
        addSocket(`stirrup_${side}`, stPivot, [0, -0.34 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.085 * S, -0.035 * S, L.headLen * 0.68], [0, 0, 0], { accepts: ['reins_anchor'] });
    }

    addSocket('head_top', headOffset, [0, 0.14 * S, 0.06 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthHost = (faceRes && faceRes.jawPivot) ? faceRes.jawPivot : headOffset;
    const mouthPos = (faceRes && faceRes.jawMouthAnchorLocal) ? faceRes.jawMouthAnchorLocal : [0, -0.04 * S, L.headLen * 0.82];
    addSocket('mouth_fx', mouthHost, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_dragon_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headOffset, { name: 'col_dragon_head', type: 'sphere', parentNode: headPivot, layer: 'creature', pad: 0.02 * S });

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
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.34 * S).toFixed(4)),
            wingSpan: Number((maxWingTipX * 2).toFixed(4))
        }
    });
}