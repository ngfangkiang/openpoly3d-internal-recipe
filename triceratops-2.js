// Asset: triceratops | Pack: dinosaur | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (quadruped_mount / dinosaur) | Rig: quadruped_creature
// Features: 3-zone muscular torso, vaulted cranial bony frill with epoccipital spikes, twin brow horns (right horn battle-scarred), nasal horn, articulated parrot-beak jaw, optional expedition saddle & barding

export const meta = {
    id: 'triceratops',
    name: 'Armored Triceratops',
    pack: 'dinosaur',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['dinosaur', 'triceratops', 'herbivore', 'prehistoric', 'mount', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cretaceous_moss', options: ['cretaceous_moss', 'badlands_ochre', 'obsidian_rex'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.96, min: 1.72, max: 2.24, step: 0.08 },
        hornOrCrestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cretaceous War Triceratops',
            values: { colorway: 'cretaceous_moss', accentColor: '', bodyLength: 1.96, hornOrCrestScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Wild Juvenile Trike',
            values: { colorway: 'badlands_ochre', accentColor: '', bodyLength: 1.72, hornOrCrestScale: 0.80, armorTier: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Elder Siege Bull',
            values: { colorway: 'cretaceous_moss', accentColor: '#FF9E2C', bodyLength: 2.24, hornOrCrestScale: 1.25, armorTier: 3, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Bioluminescent Night Bull',
            values: { colorway: 'obsidian_rex', accentColor: '#00E5FF', bodyLength: 2.04, hornOrCrestScale: 1.10, armorTier: 2, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Badlands Pack Strider',
            values: { colorway: 'badlands_ochre', accentColor: '#FF3B6B', bodyLength: 1.88, hornOrCrestScale: 1.15, armorTier: 1, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['tyrannosaurus_rex', 'velociraptor_pack', 'prehistoric_fern_cluster', 'dino_expedition_jeep'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll,
        makeConformedLimbCuff, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeLatheProfile, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, blendSeamNormals,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cretaceous_moss', 'badlands_ochre', 'obsidian_rex'], 'cretaceous_moss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.72, 2.24, 1.96);
    const hornOrCrestScale = clamp(options.hornOrCrestScale, 0.80, 1.25, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornOrCrestScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        cretaceous_moss: {
            hide: '#4E7D44', dorsal: '#2E542B', belly: '#D9C696',
            horn: '#E8DEC3', beak: '#52473B', leather: '#5A3A22',
            armor: '#D4A24C', gem: '#FF9E2C', eye: '#FFB300'
        },
        badlands_ochre: {
            hide: '#B56738', dorsal: '#7A3D1E', belly: '#EAD3A8',
            horn: '#F0E6CE', beak: '#4A3B31', leather: '#4D2F1C',
            armor: '#B8C4D0', gem: '#00E5FF', eye: '#56A846'
        },
        obsidian_rex: {
            hide: '#363C48', dorsal: '#1F232B', belly: '#8A93A2',
            horn: '#CBD4E1', beak: '#262A33', leather: '#3D271D',
            armor: '#D4A24C', gem: '#00E5FF', eye: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cretaceous_moss;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        hornS: hornOrCrestScale,
        armorTier,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.44 * S,
        chestRy: 0.48 * S,
        hipY: 0.94 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: 0.04 * S,
        headLen: 0.62 * S,
        neckH: 0.28 * S,
        neckFwd: 0.34 * S,
        frillW: 0.78 * S * hornOrCrestScale,
        frillH: 0.58 * S * hornOrCrestScale,
        frillThick: 0.048 * S,
        browHornLen: 0.54 * S * hornOrCrestScale,
        nasalHornLen: 0.22 * S * hornOrCrestScale,
        rBrowBase: 0.056 * S * hornOrCrestScale,
        rBrowTip: 0.012 * S * hornOrCrestScale,
        rNasalBase: 0.044 * S * hornOrCrestScale,
        rNasalTip: 0.011 * S * hornOrCrestScale,
        rLegTopF: 0.16 * S,
        rLegJointF: 0.115 * S,
        rLegEndF: 0.092 * S,
        rLegTopR: 0.19 * S,
        rLegJointR: 0.13 * S,
        rLegEndR: 0.10 * S
    });

    const matHide = makeMat('mat_trike_hide', 'organic_skin', {
        color: pal.hide, roughness: 0.54, metalness: 0.02, microKind: 'scales', normalScale: 0.65
    });
    const matDorsal = makeMat('mat_trike_dorsal', 'primary_surface', {
        color: pal.dorsal, roughness: 0.62, metalness: 0.03, microKind: 'hide_wrinkle', normalScale: 0.75
    });
    const matBelly = makeMat('mat_trike_belly', 'secondary_trim', {
        color: pal.belly, roughness: 0.68, metalness: 0.02, microKind: 'hide_wrinkle', normalScale: 0.45
    });
    const matHorn = makeMat('mat_trike_horn', 'stone_mineral', {
        color: pal.horn, roughness: 0.38, metalness: 0.05, microKind: 'horn_bone', normalScale: 0.60
    });
    const matBeak = makeMat('mat_trike_beak', 'wood_natural', {
        color: pal.beak, roughness: 0.46, metalness: 0.04, microKind: 'horn_bone'
    });
    const matLeather = makeMat('mat_trike_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matArmor = makeMat('mat_trike_armor', 'metal_hardware', {
        color: pal.armor, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGem = makeMat('mat_trike_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.14,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const frillDecalMat = makeCanvasDecal('mat_trike_frill_eye_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.42;
        ctx.fillStyle = pal.dorsal;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = w * 0.06;
        ctx.strokeStyle = pal.belly;
        ctx.stroke();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.52, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1B1E26';
        ctx.beginPath();
        ctx.ellipse(cx, cy, r * 0.18, r * 0.36, 0, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.44, metalness: 0.05,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.12,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cretaceous_moss;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_trike_hide) matByName.mat_trike_hide.color.set(p.hide);
        if (matByName.mat_trike_dorsal) matByName.mat_trike_dorsal.color.set(p.dorsal);
        if (matByName.mat_trike_belly) matByName.mat_trike_belly.color.set(p.belly);
        if (matByName.mat_trike_horn) matByName.mat_trike_horn.color.set(p.horn);
        if (matByName.mat_trike_beak) matByName.mat_trike_beak.color.set(p.beak);
        if (matByName.mat_trike_leather) matByName.mat_trike_leather.color.set(p.leather);
        if (matByName.mat_trike_armor) matByName.mat_trike_armor.color.set(p.armor);
        if (matByName.mat_trike_gem) {
            matByName.mat_trike_gem.color.set(g);
            setDayEmissive(matByName.mat_trike_gem, g, 0.22);
            setNightEmissive(matByName.mat_trike_gem, g, 1.45);
        }
    });

    // 1. Root Body Pivot & 3-Zone Muscular Torso
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 18], y: [-30, 30], z: [-12, 12] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.96, 1.04, 0.06 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.08,
        sternalKeel: 0.14,
        bellyFlat: 0.22,
        muscleProfile: { pectoralBulge: 0.16, ribFluting: 0.08, flankTuck: 0.10, haunchFlare: 0.20 }
    });
    const torsoMesh = markNamedPart(makeMesh('trike_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 28, radialSeg: 20 }), matHide));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Muscular scapula & haunch volumes blended into torso
    for (const [tag, sideSgn] of [['l', 1], ['r', -1]]) {
        const scapGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, scaleX: 0.68, scaleY: 1.15, scaleZ: 1.05, amp: 0.04 });
        const scapMesh = makeMesh(`trike_scapula_${tag}`, scapGeo, matHide);
        scapMesh.position.set(sideSgn * (sFront.rx * 0.78), sFront.cy - 0.02 * S, L.frontZ + 0.02 * S);
        bodyPivot.add(scapMesh);
        blendSeamNormals(scapMesh, null, torsoMesh, null, 0.06 * S);

        const haunchGeo = makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, scaleX: 0.72, scaleY: 1.20, scaleZ: 1.12, amp: 0.04 });
        const haunchMesh = makeMesh(`trike_haunch_${tag}`, haunchGeo, matHide);
        haunchMesh.position.set(sideSgn * (sRear.rx * 0.76), sRear.cy + 0.03 * S, L.rearZ);
        bodyPivot.add(haunchMesh);
        blendSeamNormals(haunchMesh, null, torsoMesh, null, 0.06 * S);
    }

    // Ventral countershading belly plates (strictly within [-0.85*halfL, +0.85*halfL])
    for (let i = 0; i < 4; i++) {
        const zScute = (-0.54 + i * 0.36) * L.halfL;
        const sBelly = torsoSpec.evalAtZ(zScute);
        const bellyPatchGeo = makeCurvedPatch(sBelly.rx * 1.18, 0.26 * S, 0.018 * S, 1.35 / S, 0.25 / S, { segX: 6, segY: 3, oval: 0.35 });
        const bellyPatch = makeMesh(`trike_belly_scute_${i + 1}`, bellyPatchGeo, matBelly);
        bellyPatch.position.set(0, sBelly.botY + 0.006 * S, zScute);
        bellyPatch.rotation.x = Math.PI * 0.5;
        bodyPivot.add(bellyPatch);
    }

    // Dorsal armored osteoderm scutes (respecting SEAT_OBSTRUCTED clearance |z - saddleZ| > 0.14 * S)
    const dorsalZones = [-0.72 * L.halfL, -0.46 * L.halfL, 0.44 * L.halfL, 0.68 * L.halfL];
    for (let i = 0; i < dorsalZones.length; i++) {
        const zD = dorsalZones[i];
        if (Math.abs(zD - L.saddleZ) <= 0.16 * S) continue;
        const sD = torsoSpec.evalAtZ(zD);
        const osteoGeo = makeRoundedBox(0.14 * S, 0.045 * S, 0.13 * S, 0.014 * S, { segments: 2, smoothness: 2.3, taper: 0.65 });
        const osteo = makeMesh(`trike_dorsal_osteoderm_${i + 1}`, osteoGeo, matDorsal);
        osteo.position.set(0, sD.topY - 0.008 * S, zD);
        osteo.rotation.x = i < 2 ? -0.14 : 0.12;
        bodyPivot.add(osteo);
    }

    // 2. Heavy Muscular Neck & Ventral Throat Scutes
    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: 0.34 * S,
        craniumH: 0.32 * S,
        snoutW: 0.20 * S,
        snoutH: 0.22 * S,
        snoutDrop: 0.055 * S,
        browRidge: 0.045 * S,
        cheekboneFlare: 0.04 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matHide, {
        scale: S,
        name: 'trike_neck',
        zNeck: L.halfL * 0.82,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.54,
        rMid: L.chestRy * 0.46,
        rTip: 0.16 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    for (let i = 0; i < 2; i++) {
        const uThroat = 0.28 + i * 0.34;
        const throatInfo = neckRes.evalNeckSurfaceAt(uThroat, Math.PI, -0.004 * S);
        const throatGeo = makeCurvedPatch(0.18 * S, 0.12 * S, 0.016 * S, 1.8 / S, 0.4 / S, { segX: 6, segY: 3, oval: 0.4 });
        const throatScute = makeMesh(`trike_throat_scute_${i + 1}`, throatGeo, matBelly);
        throatScute.position.set(...throatInfo.localPos);
        throatScute.rotation.x = throatInfo.rotX;
        throatInfo.bone.add(throatScute);
    }

    // 3. Head, Vaulted Cranial Frill, 3 Horns & Parrot Beak
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-26, 28], y: [-38, 38], z: [-16, 16] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.22, 0, 0], [0, 0, 0], { isPreview: false });

    const headMesh = markNamedPart(makeMesh('trike_head', makeCreatureHeadLoft(headSpec), matHide));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matHide, primary: matHide, trim: matDorsal, horn: matHorn, teeth: matHorn
    }, {
        faceHost: headOffset,
        archetypeRole: 'draconic',
        irisColor: pal.eye,
        pupilShape: 'round',
        eyeRadius: 0.030 * S,
        browFierceness: 0.35,
        hasArticulatedJaw: true,
        fangPairs: 0
    });

    // Sculpted upper rostral parrot beak
    const beakPts = [
        [0, -0.02 * S, L.headLen * 0.68],
        [0, -0.04 * S, L.headLen * 0.82],
        [0, -0.095 * S, L.headLen * 0.90]
    ];
    const upperBeakGeo = makeTaperedTube(beakPts, [0.088 * S, 0.062 * S, 0.016 * S], 8, 8, {
        profile: 'd_trim', aspect: 1.25, normalHint: [0, 1, 0]
    });
    const upperBeak = markNamedPart(makeMesh('trike_upper_beak', upperBeakGeo, matBeak));
    headOffset.add(upperBeak);

    if (faceRes && faceRes.jawHost) {
        const lowerBeakGeo = makeRoundedBox(0.11 * S, 0.052 * S, 0.13 * S, 0.018 * S, { segments: 2, smoothness: 2.3, taper: 0.68 });
        const lowerBeak = makeMesh('trike_lower_beak', lowerBeakGeo, matBeak);
        lowerBeak.position.set(0, -0.012 * S, L.headLen * 0.56);
        faceRes.jawHost.add(lowerBeak);
    }

    // Iconic Vaulted Cranial Shield Frill (anchored at occipital rear of skull)
    const frillShieldGeo = makeCurvedPatch(L.frillW, L.frillH, L.frillThick, 1.35 / S, -0.55 / S, {
        segX: 10, segY: 8, oval: 0.72
    });
    const frillShield = markNamedPart(makeMesh('trike_cranial_frill', frillShieldGeo, matDorsal));
    frillShield.position.set(0, L.frillH * 0.40 + 0.04 * S, -0.04 * S);
    frillShield.rotation.x = -0.46;
    headOffset.add(frillShield);

    // Central sagittal crest ridge along frill
    const frillCrestGeo = makeRoundedBox(0.068 * S, L.frillH * 0.82, L.frillThick * 1.45, 0.020 * S, { segments: 2, smoothness: 2.3, taper: 0.75 });
    const frillCrest = makeMesh('trike_frill_crest_ridge', frillCrestGeo, matHide);
    frillCrest.position.set(0, 0, 0.008 * S);
    frillShield.add(frillCrest);

    // Paired eye-spot decals on front face of the frill
    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const spotDiam = Math.min(L.frillW, L.frillH) * 0.28;
        mountSurfaceDecal(`trike_frill_eyespot_${sideTag}`, frillShield, frillDecalMat, [spotDiam, spotDiam], {
            face: '+z',
            shape: 'circle',
            offsetUV: [sgn * L.frillW * 0.23, L.frillH * 0.08],
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });
    }

    // Epoccipital perimeter bone spikes around the frill rim
    const epoccipitalAngles = [-72, -48, -24, 0, 24, 48, 72];
    for (let i = 0; i < epoccipitalAngles.length; i++) {
        const angDeg = epoccipitalAngles[i];
        const angRad = (angDeg * Math.PI) / 180;
        const rx = L.frillW * 0.47 * Math.sin(angRad);
        const ry = L.frillH * 0.45 * Math.cos(angRad);
        const rz = -0.032 * S * Math.sin(angRad) * Math.sin(angRad);
        const spikeGeo = makeLatheProfile([
            [0, 0],
            [0.034 * S * L.hornS, 0.008 * S],
            [0.024 * S * L.hornS, 0.045 * S * L.hornS],
            [0, 0.082 * S * L.hornS]
        ], 8);
        const spike = makeMesh(`trike_frill_spike_${i + 1}`, spikeGeo, matHorn);
        spike.position.set(rx, ry, rz);
        spike.rotation.z = -angRad;
        spike.rotation.x = 0.14;
        frillShield.add(spike);
    }

    // Nasal horn on snout bridge
    const nasalAnchor = evalCreatureHeadPoint(headSpec, 0.72, 0, -0.012 * S);
    const nasalHornPts = [
        [0, 0, 0],
        [0, L.nasalHornLen * 0.52, L.nasalHornLen * 0.18],
        [0, L.nasalHornLen, L.nasalHornLen * 0.05]
    ];
    const nasalHornGeo = makeTaperedTube(nasalHornPts, [L.rNasalBase, L.rNasalBase * 0.62, L.rNasalTip], 8, 8);
    const nasalHorn = markNamedPart(makeMesh('trike_horn_nasal', nasalHornGeo, matHorn));
    nasalHorn.position.set(...nasalAnchor);
    headOffset.add(nasalHorn);

    // Twin supraorbital brow horns (Hero Asymmetry: right horn battle-chipped with golden/steel clamp band)
    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const browAnchor = evalCreatureHeadPoint(headSpec, 0.26, sgn * 28, -0.016 * S);
        const isScarredRight = sideTag === 'r';
        const hLen = isScarredRight ? L.browHornLen * 0.82 : L.browHornLen;
        const tipR = isScarredRight ? L.rBrowBase * 0.34 : L.rBrowTip;
        const hornPts = [
            [0, 0, 0],
            [sgn * 0.035 * S, hLen * 0.36, hLen * 0.42],
            [sgn * 0.048 * S, hLen * 0.74, hLen * 0.82],
            [sgn * 0.036 * S, hLen * 0.92, hLen]
        ];
        const browHornGeo = makeTaperedTube(hornPts, [
            L.rBrowBase,
            L.rBrowBase * 0.74,
            L.rBrowBase * 0.46,
            tipR
        ], 10, 8);
        const browHorn = markNamedPart(makeMesh(`trike_horn_brow_${sideTag}`, browHornGeo, matHorn));
        browHorn.position.set(...browAnchor);
        headOffset.add(browHorn);

        // Keratin base collar ring
        const bossGeo = makeLatheProfile([
            [0, 0],
            [L.rBrowBase * 1.24, 0],
            [L.rBrowBase * 1.12, 0.045 * S],
            [0, 0.045 * S]
        ], 10);
        const boss = makeMesh(`trike_horn_boss_${sideTag}`, bossGeo, matDorsal);
        boss.position.set(...browAnchor);
        boss.rotation.x = 0.72;
        headOffset.add(boss);

        // Hero Asymmetry: forged reinforcement band on scarred right brow horn
        if (isScarredRight) {
            const bandGeo = makeLatheProfile([
                [0, 0],
                [L.rBrowBase * 0.72, 0],
                [L.rBrowBase * 0.68, 0.048 * S],
                [0, 0.048 * S]
            ], 10);
            const hornBand = markNamedPart(makeMesh('trike_horn_battle_band_r', bandGeo, matArmor));
            hornBand.position.set(
                browAnchor[0] + sgn * 0.038 * S,
                browAnchor[1] + hLen * 0.46,
                browAnchor[2] + hLen * 0.52
            );
            hornBand.rotation.x = 0.78;
            headOffset.add(hornBand);
        }
    }

    // Cranial armor & glowing brow core gem (when armorTier >= 2)
    const browGemGeo = makeRoundedBox(0.052 * S, 0.052 * S, 0.032 * S, 0.014 * S, { segments: 2, smoothness: 2.4 });
    const browGem = markNamedPart(makeMesh('trike_frill_core_gem', browGemGeo, matGem));
    browGem.position.set(0, L.frillH * 0.18 + 0.05 * S, 0.028 * S);
    frillShield.add(browGem);

    if (armorTier >= 2) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.22, tEnd: 0.66, clearance: 0.012 * S, thickness: 0.016 * S, spanAngleDeg: 68, crestHeight: 0.018 * S
        });
        const chamfron = markNamedPart(makeMesh('trike_head_chamfron', chamfronGeo, matArmor));
        headOffset.add(chamfron);
    }

    // 4. Four Columnar Dinosaur Legs + Sculpted 3-Toe Dino Feet
    const deg = Math.PI / 180;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 36;
        const ankleX = isFront ? -4 : -18;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.44 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.20;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.065 * S) / Math.max(0.6, cosSum);

        const rTop = isFront ? L.rLegTopF : L.rLegTopR;
        const rJoint = isFront ? L.rLegJointF : L.rLegJointR;
        const rEnd = isFront ? L.rLegEndF : L.rLegEndR;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matHide, {
                digitigrade: true,
                upperLen: totalDrop * 0.44,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.20,
                rTop,
                rJoint,
                rEnd,
                chubbyFlare: 0.22,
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

            const dinoFoot = makeSculptedPawOrHoof(`foot_${prefix}${side}`, 'dino_three_toe', {
                primary: matHide, skin: matHide, claw: matHorn, pad: matDorsal
            }, { scale: S * (isFront ? 1.05 : 1.15) });
            dinoFoot.position.set(...leg.footLocalPos);
            dinoFoot.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(dinoFoot);

            if (armorTier >= 3) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.82,
                    clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.010 * S
                });
                const greave = makeMesh(`trike_greave_${prefix}${side}`, greaveGeo, matArmor);
                leg.lowerAttachFrame.add(greave);
            }
        }
    }

    // 5. Heavy Terrestrial Counterbalance Tail + Caudal Scutes
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matHide, {
        scale: S,
        style: 'terrestrial',
        name: 'trike_tail',
        points: [
            [0, 0, 0],
            [0, -0.08 * S, -0.34 * S],
            [0, -0.14 * S, -0.72 * S],
            [0, -0.12 * S, -1.06 * S]
        ],
        radii: [0.22 * S, 0.15 * S, 0.095 * S, 0.032 * S],
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-20, 24], y: [-32, 32] }
        });
    }

    for (let i = 0; i < 2; i++) {
        const tailBone = tailRes.bones[i];
        const caudalSpikeGeo = makeRoundedBox(0.055 * S, 0.068 * S, 0.11 * S, 0.014 * S, { segments: 2, smoothness: 2.3, taper: 0.55 });
        const caudalSpike = makeMesh(`trike_tail_osteoderm_${i + 1}`, caudalSpikeGeo, matDorsal);
        caudalSpike.position.set(0, (0.14 - i * 0.04) * S, -0.12 * S);
        caudalSpike.rotation.x = -0.22;
        tailBone.add(caudalSpike);
    }

    // 6. Conformed Expedition Saddle, Asymmetric Bedroll, Barding & Stirrups
    if (armorTier >= 1) {
        const saddlePadGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.25 * S, L.saddleZ + 0.25 * S, {
            thickness: 0.026 * S, clearance: 0.010 * S, spanAngleDeg: 112
        });
        bodyPivot.add(markNamedPart(makeMesh('trike_saddle_pad', saddlePadGeo, matLeather)));

        // Pommel & cantle bolsters clear of |z - saddleZ| <= 0.14 * S
        const pommelPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.20 * S, 0, 0.028 * S);
        const pommelGeo = makeRoundedBox(0.24 * S, 0.075 * S, 0.065 * S, 0.020 * S, { segments: 2, smoothness: 2.3, taper: 0.82 });
        const pommel = makeMesh('trike_saddle_pommel', pommelGeo, matArmor);
        pommel.position.set(...pommelPt);
        bodyPivot.add(pommel);

        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.20 * S, 0, 0.032 * S);
        const cantleGeo = makeRoundedBox(0.30 * S, 0.095 * S, 0.075 * S, 0.022 * S, { segments: 2, smoothness: 2.3, taper: 0.85 });
        const cantle = makeMesh('trike_saddle_cantle', cantleGeo, matArmor);
        cantle.position.set(...cantlePt);
        cantle.rotation.x = -0.18;
        bodyPivot.add(cantle);

        // Conformed asymmetric right-flank expedition bedroll
        buildSaddleBedroll('trike_bedroll_r', torsoSpec, {
            cloth: matBelly, strap: matLeather, buckle: matArmor
        }, {
            scale: S,
            zCenter: L.saddleZ - 0.26 * S,
            placement: 'flank_longitudinal',
            side: 'r',
            parent: bodyPivot
        });
    }

    if (armorTier >= 2) {
        // Flank armor plates conformed via evalSurfaceFrameAt
        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const frame = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.05 * S, sgn * 1.08, 0.014 * S);
            const plateGeo = makeCurvedPatch(0.32 * S, 0.26 * S, 0.022 * S, 1.4 / S, 0.5 / S, { segX: 6, segY: 4, oval: 0.45 });
            const flankPlate = markNamedPart(makeMesh(`trike_shoulder_barding_${sideTag}`, plateGeo, matArmor));
            flankPlate.position.set(...frame.pos);
            flankPlate.rotation.set(...frame.rotLongitudinal);
            bodyPivot.add(flankPlate);

            const lanternGemGeo = makeRoundedBox(0.044 * S, 0.044 * S, 0.026 * S, 0.012 * S, { segments: 2, smoothness: 2.4 });
            const lanternGem = makeMesh(`trike_barding_gem_${sideTag}`, lanternGemGeo, matGem);
            lanternGem.position.set(0, 0, 0.016 * S);
            flankPlate.add(lanternGem);
        }
    }

    // Swinging stirrups & standard quadruped_creature sockets
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.036 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [
            sgn * (sMid.rx + 0.024 * S),
            sMid.cy + 0.04 * S,
            L.saddleZ + 0.05 * S
        ], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        const strapMesh = makeMesh(`stirrup_strap_${side}`, makeRoundedBox(0.024 * S, 0.30 * S, 0.042 * S, 0.008 * S, 1, 2.4), matLeather);
        strapMesh.position.set(0, -0.15 * S, 0);
        stPivot.add(strapMesh);

        const ironMesh = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.036 * S, 0.085 * S, 0.10 * S, 0.012 * S, 1, 2.6), matArmor);
        ironMesh.position.set(0, -0.32 * S, 0);
        stPivot.add(ironMesh);

        addSocket(`stirrup_${side}`, stPivot, [0, -0.35 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.13 * S, -0.03 * S, L.headLen * 0.58], [0, 0, 0], { accepts: ['reins_anchor'] });
        addSocket(`saddlebag_${side}`, bodyPivot, [sgn * (sMid.rx + 0.03 * S), sMid.cy + 0.08 * S, L.saddleZ - 0.22 * S], [0, sgn * Math.PI * 0.5, 0], { accepts: ['backpack', 'pickup'] });
    }

    addSocket('head_top', headOffset, [0, 0.20 * S, 0.08 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthTarget = (faceRes && faceRes.jawPivot) ? faceRes.jawPivot : headOffset;
    addSocket('mouth_fx', mouthTarget, [0, -0.04 * S, L.headLen * 0.78], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_triceratops_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

    const legLenVal = Number((L.hipY - 0.065 * S).toFixed(4));
    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: legLenVal,
            frontLegLength: legLenVal,
            rearLegLength: legLenVal,
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.35 * S).toFixed(4))
        }
    });
}