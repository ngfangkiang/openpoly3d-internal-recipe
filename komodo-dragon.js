// Asset: komodo_dragon | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy-bodied Komodo monitor lizard with 3-zone reptilian countershading, osteoderm ridges, forked tongue, and optional expedition telemetry gear.
export const meta = {
    id: 'komodo_dragon',
    name: 'Komodo Dragon',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wild_predator', 'equippable_sockets'],
    sceneTags: ['komodo', 'lizard', 'reptile', 'monitor', 'wildlife', 'tropical', 'quadruped'],
    region: ['southeast_asia', 'tropical_island'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'komodo_olive', options: ['komodo_olive', 'volcanic_ash', 'savanna_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.28, min: 1.10, max: 1.52, step: 0.06 },
        crestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.6, max: 1.45, step: 0.15 },
        armorTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Island Alpha', values: { colorway: 'komodo_olive', accentColor: '', bodyLength: 1.28, crestScale: 1.0, armorTier: 1, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Juvenile', values: { colorway: 'savanna_ochre', accentColor: '', bodyLength: 1.10, crestScale: 0.6, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Expedition Titan', values: { colorway: 'volcanic_ash', accentColor: '', bodyLength: 1.52, crestScale: 1.45, armorTier: 3, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Nocturnal Stalker', values: { colorway: 'volcanic_ash', accentColor: '#FF9E2C', bodyLength: 1.34, crestScale: 1.15, armorTier: 2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Armored Monitor', values: { colorway: 'savanna_ochre', accentColor: '#00E5FF', bodyLength: 1.40, crestScale: 1.30, armorTier: 2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tropical_monitor_nest', 'volcanic_basalt_boulder', 'ranger_field_crate', 'jungle_palm_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        makeRoundedBox, makeSmoothBlob, makeCurvedPatch, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        createCreatureTorsoSpec, blendSeamNormals, makeCreatureHeadLoft, evalCreatureHeadPoint,
        buildCreatureFacialFeatures, buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff, buildSaddleBedroll,
        makeSkinnedLimb, makeSculptedPawOrHoof,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['komodo_olive', 'volcanic_ash', 'savanna_ochre'], 'komodo_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.10, 1.52, 1.28);
    const crestScale = clamp(options.crestScale, 0.6, 1.45, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, crestScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        komodo_olive: {
            scale: '#4D5A44', belly: '#B8AD8E', osteo: '#353F30', scar: '#9C8A78',
            claw: '#2B2723', leather: '#5A3A22', metal: '#B8A06A', cloth: '#6A7B56',
            iris: '#D98C2B', beacon: '#FF9E2C'
        },
        volcanic_ash: {
            scale: '#3E434B', belly: '#8C8E94', osteo: '#272B31', scar: '#887A75',
            claw: '#1F2126', leather: '#443228', metal: '#8F9AA6', cloth: '#545B66',
            iris: '#FF7B29', beacon: '#FF9E2C'
        },
        savanna_ochre: {
            scale: '#7B6443', belly: '#D4C29A', osteo: '#56442D', scar: '#B69A7B',
            claw: '#362B22', leather: '#6B4226', metal: '#D4A24C', cloth: '#4F6D4A',
            iris: '#C96F1A', beacon: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.komodo_olive;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.27 * S,
        chestRy: 0.22 * S,
        hipY: 0.44 * S,
        frontZ: bodyLength * 0.28 * S,
        rearZ: -bodyLength * 0.29 * S,
        saddleZ: 0.01 * S,
        headLen: 0.42 * S,
        neckH: 0.15 * S,
        neckFwd: 0.33 * S,
        tailLen: bodyLength * 0.94 * S,
        crestS: crestScale
    });

    const matScale = makeMat('mat_komodo_scale', 'organic_skin', {
        color: pal.scale, roughness: 0.62, metalness: 0.03, microKind: 'scales', normalScale: 0.72
    });
    const matBelly = makeMat('mat_komodo_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.70, metalness: 0.02, microKind: 'hide_wrinkle', normalScale: 0.55
    });
    const matOsteo = makeMat('mat_komodo_osteo', 'secondary_trim', {
        color: pal.osteo, roughness: 0.52, metalness: 0.05, microKind: 'horn_bone', normalScale: 0.75
    });
    const matScar = makeMat('mat_komodo_scar', 'organic_skin', {
        color: pal.scar, roughness: 0.74, metalness: 0.02
    });
    const matClaw = makeMat('mat_komodo_claw', 'secondary_trim', {
        color: pal.claw, roughness: 0.44, metalness: 0.06, microKind: 'horn_bone'
    });
    const matGum = makeMat('mat_komodo_gum', 'organic_skin', {
        color: '#6E383C', roughness: 0.36, metalness: 0.02
    });
    const matTeeth = makeMat('mat_komodo_teeth', 'secondary_trim', {
        color: '#EFE8D5', roughness: 0.24, metalness: 0.04
    });
    const matTongue = makeMat('mat_komodo_tongue', 'organic_skin', {
        color: '#E6B84C', roughness: 0.28, metalness: 0.02
    });
    const matLeather = makeMat('mat_komodo_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matMetal = makeMat('mat_komodo_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCloth = makeMat('mat_komodo_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matDark = makeMat('mat_komodo_dark', 'secondary_trim', {
        color: '#23262B', roughness: 0.76, metalness: 0.04
    });
    const matBeacon = makeMat('mat_komodo_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.10,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matTagDecal = makeCanvasDecal('mat_komodo_tag_decal', (ctx, w, h) => {
        ctx.fillStyle = '#252B30';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#F2E7CF';
        ctx.font = 'bold 58px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('KMD-04', w * 0.5, h * 0.42, w - 44);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('FLORES BIO', w * 0.5, h * 0.72, w - 44);
    }, { width: 256, height: 160, roughness: 0.45, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.komodo_olive;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_komodo_scale) matByName.mat_komodo_scale.color.set(p.scale);
        if (matByName.mat_komodo_belly) matByName.mat_komodo_belly.color.set(p.belly);
        if (matByName.mat_komodo_osteo) matByName.mat_komodo_osteo.color.set(p.osteo);
        if (matByName.mat_komodo_scar) matByName.mat_komodo_scar.color.set(p.scar);
        if (matByName.mat_komodo_claw) matByName.mat_komodo_claw.color.set(p.claw);
        if (matByName.mat_komodo_leather) matByName.mat_komodo_leather.color.set(p.leather);
        if (matByName.mat_komodo_metal) matByName.mat_komodo_metal.color.set(p.metal);
        if (matByName.mat_komodo_cloth) matByName.mat_komodo_cloth.color.set(p.cloth);
        if (matByName.mat_komodo_beacon) {
            matByName.mat_komodo_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_komodo_beacon, bHex, 0.22);
            setNightEmissive(matByName.mat_komodo_beacon, bHex, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-35, 35], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.93, 0.94, 0.025 * S, {
        dorsalRidge: 0.06, sternalKeel: 0.04, bellyFlat: 0.22,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.06, flankTuck: 0.06, haunchFlare: 0.16 }
    });
    const torsoMesh = markNamedPart(makeMesh('komodo_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matScale));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Muscular static shoulder & haunch bulges blended into torso
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const shGeo = makeSmoothBlob(0.115 * S, { wSeg: 10, hSeg: 8, scaleX: 0.72, scaleY: 0.95, scaleZ: 1.25, amp: 0.04, seed: sgn > 0 ? 11 : 17 });
        const shMesh = makeMesh(`shoulder_muscle_${side}`, shGeo, matScale);
        shMesh.position.set(sgn * (sFront.rx * 0.78), sFront.cy - 0.02 * S, L.frontZ + 0.02 * S);
        bodyPivot.add(shMesh);
        blendSeamNormals(shMesh, null, torsoMesh, null, 0.06 * S);

        const hqGeo = makeSmoothBlob(0.125 * S, { wSeg: 10, hSeg: 8, scaleX: 0.76, scaleY: 0.98, scaleZ: 1.32, amp: 0.04, seed: sgn > 0 ? 23 : 29 });
        const hqMesh = makeMesh(`haunch_muscle_${side}`, hqGeo, matScale);
        hqMesh.position.set(sgn * (sRear.rx * 0.76), sRear.cy - 0.015 * S, L.rearZ - 0.02 * S);
        bodyPivot.add(hqMesh);
        blendSeamNormals(hqMesh, null, torsoMesh, null, 0.06 * S);
    }

    // Ventral countershaded belly scutes strictly within [-0.76, +0.72] * halfL
    for (let i = 0; i < 6; i++) {
        const u = i / 5;
        const zPos = (-0.72 + u * 1.42) * L.halfL;
        const sl = torsoSpec.evalAtZ(zPos);
        const scuteW = sl.rx * 1.34;
        const scuteL = (L.len / 6) * 0.86;
        const patchGeo = makeCurvedPatch(scuteW, scuteL, 0.016 * S, 1.35 / S, 0.25 / S, { segX: 6, segY: 3, oval: 0.25 });
        const scute = makeMesh(`belly_scute_${i}`, patchGeo, matBelly);
        scute.position.set(0, sl.botY + 0.008 * S, zPos);
        scute.rotation.x = Math.PI * 0.5;
        bodyPivot.add(scute);
    }

    // Dorsal dermal spine ridges (always present) + optional alpha osteoderm plates
    for (let i = 0; i < 7; i++) {
        const u = i / 6;
        const zPos = (-0.74 + u * 1.48) * L.halfL;
        if (armorTier >= 3 && Math.abs(zPos - L.saddleZ) <= 0.16 * S) continue;
        const surfPt = torsoSpec.evalSurfaceAt(zPos, 0, -0.010 * S);
        const ridgeH = (0.026 + Math.sin(u * Math.PI) * 0.018) * S * L.crestS;
        const ridgeW = (0.048 + Math.sin(u * Math.PI) * 0.022) * S;
        const ridgeGeo = makeRoundedBox(ridgeW, ridgeH, 0.095 * S, 0.012 * S, { segments: 2, smoothness: 2.3, taper: 0.65 });
        const ridge = makeMesh(`dorsal_ridge_${i}`, ridgeGeo, matOsteo);
        ridge.position.set(surfPt[0], surfPt[1] + ridgeH * 0.35, surfPt[2]);
        ridge.rotation.x = -0.14 + (rand() - 0.5) * 0.06;
        ridge.rotation.z = (rand() - 0.5) * 0.06;
        bodyPivot.add(ridge);

        if (armorTier >= 1 && i % 2 === 1) {
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const fr = torsoSpec.evalSurfaceFrameAt(zPos, sgn * 0.52, -0.006 * S);
                const plateGeo = makeRoundedBox(0.052 * S, 0.020 * S * L.crestS, 0.088 * S, 0.008 * S, { segments: 1, smoothness: 2.4, taper: 0.72 });
                const plate = makeMesh(`osteo_flank_${i}_${side}`, plateGeo, matOsteo);
                plate.position.set(...fr.pos);
                plate.rotation.set(0, 0, -sgn * 0.48);
                bodyPivot.add(plate);
            }
        }
    }

    // Hero Asymmetric Accent #1: Left flank triple battle scars
    for (let i = 0; i < 3; i++) {
        const zBase = (0.06 - i * 0.09) * L.halfL;
        const p0 = torsoSpec.evalSurfaceAt(zBase + 0.05 * S, 1.18, -0.002 * S);
        const p1 = torsoSpec.evalSurfaceAt(zBase, 1.38, 0.002 * S);
        const p2 = torsoSpec.evalSurfaceAt(zBase - 0.06 * S, 1.56, -0.003 * S);
        const scarGeo = makeTaperedTube([p0, p1, p2], [0.005 * S, 0.010 * S, 0.004 * S], 6, 6, { profile: 'd_trim' });
        bodyPivot.add(makeMesh(`flank_scar_${i}`, scarGeo, matScar));
    }

    // Muscular neck with ventral gular throat folds & dorsal nuchal scales
    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: 0.22 * S,
        craniumH: 0.16 * S,
        snoutW: 0.145 * S,
        snoutH: 0.105 * S,
        snoutDrop: 0.018 * S,
        browRidge: 0.14 * L.crestS,
        orbitIndent: 0.08,
        cheekboneFlare: 0.12
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matScale, {
        scale: S, name: 'komodo_neck', zNeck: L.halfL * 0.82,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.155 * S, rMid: 0.136 * S, rTip: 0.114 * S,
        aspect: 0.88, craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    for (let i = 0; i < 3; i++) {
        const u = 0.24 + i * 0.24;
        const throatInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, -0.008 * S);
        const foldGeo = makeRoundedBox(throatInfo.radius * 1.48, 0.042 * S, 0.072 * S, 0.014 * S, { segments: 2, smoothness: 2.5 });
        const fold = makeMesh(`throat_gular_fold_${i}`, foldGeo, matBelly);
        fold.position.set(...throatInfo.localPos);
        fold.rotation.x = throatInfo.rotX;
        throatInfo.bone.add(fold);

        const crestInfo = neckRes.evalNeckAt(u, -0.006 * S);
        const nuchGeo = makeRoundedBox(0.044 * S, 0.026 * S * L.crestS, 0.068 * S, 0.009 * S, { segments: 1, smoothness: 2.3, taper: 0.65 });
        const nuch = makeMesh(`neck_nuchal_scale_${i}`, nuchGeo, matOsteo);
        nuch.position.set(...crestInfo.localPos);
        crestInfo.bone.add(nuch);
    }

    // Hero Asymmetric Accent #2: Wildlife Expedition GPS Telemetry Collar (armorTier >= 1)
    if (armorTier >= 1) {
        const collarInfo = neckRes.evalNeckAt(0.32, 0);
        const rCollar = collarInfo.radius + 0.014 * S;
        const ringPts = [];
        for (let k = 0; k < 12; k++) {
            const ang = (k / 12) * Math.PI * 2;
            ringPts.push([Math.sin(ang) * rCollar, Math.cos(ang) * rCollar * 0.90, 0]);
        }
        const collarGeo = makeTaperedTube(ringPts, 0.018 * S, 16, 8, { closed: true, profile: 'strap', aspect: 0.55 });
        const collarMesh = makeMesh('telemetry_collar', collarGeo, matLeather);
        collarMesh.position.set(collarInfo.localPos[0], collarInfo.localPos[1] - collarInfo.radius * 0.92, collarInfo.localPos[2]);
        collarInfo.bone.add(collarMesh);

        const podGeo = makeRoundedBox(0.046 * S, 0.066 * S, 0.094 * S, 0.010 * S, { segments: 2, smoothness: 2.4 });
        const podMesh = markNamedPart(makeMesh('telemetry_gps_pod', podGeo, matMetal));
        podMesh.position.set(-rCollar - 0.012 * S, collarInfo.localPos[1] - collarInfo.radius * 0.92, collarInfo.localPos[2]);
        collarInfo.bone.add(podMesh);
        mountSurfaceDecal('telemetry_tag_decal', podMesh, matTagDecal, [0.072 * S, 0.046 * S], {
            face: '-x', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const ledGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6 });
        const ledMesh = makeMesh('telemetry_beacon_led', ledGeo, matBeacon);
        ledMesh.position.set(-0.022 * S, 0.020 * S, 0.028 * S);
        podMesh.add(ledMesh);

        const antGeo = makeTaperedTube([[0, 0, 0], [-0.018 * S, 0.085 * S, -0.025 * S]], [0.006 * S, 0.003 * S], 6, 6);
        const antMesh = makeMesh('telemetry_antenna', antGeo, matDark);
        antMesh.position.set(0, 0.028 * S, -0.022 * S);
        podMesh.add(antMesh);
    }

    // Head, articulated jaw, forked tongue & brow ridges
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-45, 45], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.14, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('komodo_head', makeCreatureHeadLoft(headSpec), matScale));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matScale, primary: matScale, trim: matOsteo, horn: matClaw,
        nostril: matDark, trimDark: matDark, gum: matGum, teeth: matTeeth, tongue: matTongue
    }, {
        faceHost: headOffset, archetypeRole: 'draconic', irisColor: pal.iris, pupilShape: 'slit',
        hasArticulatedJaw: true, jawOpenRatio: nightMode ? 0.18 : 0.06, fangPairs: 3, attachCorrectives: true
    });

    // Sculpted monitor brow ridges (asymmetric scar notch on left brow)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bPt = evalCreatureHeadPoint(headSpec, 0.42, sgn * 48, -0.006 * S);
        const browGeo = makeRoundedBox(0.036 * S, 0.024 * S * L.crestS, 0.115 * S, 0.009 * S, { segments: 1, smoothness: 2.3, taper: 0.72 });
        const brow = makeMesh(`brow_ridge_${side}`, browGeo, matOsteo);
        brow.position.set(...bPt);
        brow.rotation.set(-0.08, sgn * 0.16, -sgn * 0.22);
        headOffset.add(brow);
    }

    // Iconic forked Komodo tongue extending from oral cavity
    const tongueHost = faceRes && faceRes.jawHost ? faceRes.jawHost : headOffset;
    const mouthAnchor = faceRes && faceRes.jawMouthAnchorLocal ? faceRes.jawMouthAnchorLocal : [0, -0.025 * S, L.headLen * 0.72];
    const tongueBase = makeTaperedTube(
        [[mouthAnchor[0], mouthAnchor[1] + 0.008 * S, mouthAnchor[2] - 0.06 * S], [mouthAnchor[0], mouthAnchor[1] + 0.004 * S, mouthAnchor[2] + 0.055 * S]],
        [0.014 * S, 0.009 * S], 6, 6, { profile: 'ribbon', aspect: 0.45 }
    );
    tongueHost.add(makeMesh('komodo_tongue_stem', tongueBase, matTongue));
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tineGeo = makeTaperedTube([
            [mouthAnchor[0], mouthAnchor[1] + 0.004 * S, mouthAnchor[2] + 0.050 * S],
            [mouthAnchor[0] + sgn * 0.018 * S, mouthAnchor[1] - 0.004 * S, mouthAnchor[2] + 0.095 * S],
            [mouthAnchor[0] + sgn * 0.032 * S, mouthAnchor[1] - 0.014 * S, mouthAnchor[2] + 0.128 * S]
        ], [0.006 * S, 0.004 * S, 0.002 * S], 6, 5);
        tongueHost.add(makeMesh(`komodo_tongue_fork_${side}`, tineGeo, matTongue));
    }

    if (armorTier >= 2) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.14, tEnd: 0.76, clearance: 0.012 * S, spanAngleDeg: 70, thickness: 0.014 * S, crestHeight: 0.014 * S * L.crestS
        });
        headOffset.add(markNamedPart(makeMesh('komodo_brow_plate', chamfronGeo, matMetal)));
    }

    // 4 Muscular Quadruped Legs obeying +X Rotation Sign Law & flat y=0 planting
    const deg = Math.PI / 180;
    let frontLegLen = 0;
    let rearLegLen = 0;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 12 : -18;
        const lowerX = isFront ? -16 : 38;
        const ankleX = isFront ? 4 : -20;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.18;
        const footClearY = 0.055 * S;
        const totalDrop = (L.hipY + originY - footClearY) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop; else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matScale, {
                digitigrade: true,
                upperLen: totalDrop * 0.42, lowerLen: totalDrop * 0.36, tarsusLen: totalDrop * 0.22,
                rTop: 0.102 * S, rJoint: 0.070 * S, rEnd: 0.052 * S,
                chubbyFlare: 0.22, profile: 'anatomical_leg', isLeg: true,
                origin: [sgn * (sLeg.rx * 0.86), originY, zPos],
                restAngleXDeg: restX, lowerBendXDeg: lowerX, ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            const talon = makeSculptedPawOrHoof(`talon_${prefix}${side}`, 'reptile_talon', {
                primary: matScale, claw: matClaw, pad: matDark
            }, { scale: S * 1.15 });
            talon.position.set(...leg.footLocalPos);
            talon.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(talon);

            if (armorTier >= 2) {
                const cuffGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.72,
                    clearance: 0.012 * S, flareTop: 0.010 * S, flareBot: 0.008 * S
                });
                const cuffMesh = makeMesh(`leg_bracer_${prefix}${side}`, cuffGeo, isFront ? matMetal : matLeather);
                leg.lowerAttachFrame.add(cuffMesh);
            }
        }
    }

    // Heavy Muscular Komodo Tail with gentle S-sweep & dorsal osteoderms
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matScale, {
        scale: S, style: 'terrestrial', name: 'komodo_tail',
        zAttach: -L.halfL * 0.80,
        points: [
            [0, 0, 0],
            [0.04 * S, -0.05 * S, -L.tailLen * 0.34],
            [0.12 * S, -0.12 * S, -L.tailLen * 0.68],
            [0.06 * S, -0.14 * S, -L.tailLen]
        ],
        radii: [0.155 * S, 0.108 * S, 0.060 * S, 0.020 * S],
        aspect: 1.08, boneCount: 3, bonePrefix: 'tail', tubularSeg: 18, radialSeg: 12
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-20, 25], y: [-38, 38] }
        });
    }
    for (let i = 0; i < 2; i++) {
        const bone = tailRes.bones[i];
        const rT = (0.042 - i * 0.012) * S;
        const scGeo = makeRoundedBox(rT, (0.026 - i * 0.006) * S * L.crestS, 0.088 * S, 0.008 * S, { segments: 1, smoothness: 2.3, taper: 0.65 });
        const scMesh = makeMesh(`tail_ridge_${i}`, scGeo, matOsteo);
        scMesh.position.set(0, (0.115 - i * 0.038) * S, -0.08 * S);
        bone.add(scMesh);
        if (armorTier >= 3) {
            const spGeo = makeRoundedBox(0.024 * S, 0.036 * S * L.crestS, 0.055 * S, 0.006 * S, { segments: 1, smoothness: 2.2, taper: 0.45 });
            const spMesh = makeMesh(`tail_armor_spike_${i}`, spGeo, matMetal);
            spMesh.position.set(0, (0.128 - i * 0.040) * S, -0.18 * S);
            bone.add(spMesh);
        }
    }

    // Tier 3 Expedition Pack & Bedroll (keeps rider_seat clear)
    if (armorTier >= 3) {
        const padGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.20 * S, L.saddleZ + 0.20 * S, { thickness: 0.020 * S, clearance: 0.010 * S });
        bodyPivot.add(markNamedPart(makeMesh('expedition_pack_pad', padGeo, matLeather)));
        buildSaddleBedroll('expedition_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matMetal }, {
            scale: S, zCenter: L.saddleZ - 0.20 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });
        const packFr = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.08 * S, 1.05, 0.014 * S);
        const satGeo = makeRoundedBox(0.085 * S, 0.135 * S, 0.18 * S, 0.018 * S, { segments: 2, smoothness: 2.4 });
        const satMesh = makeMesh('expedition_satchel_l', satGeo, matLeather);
        satMesh.position.set(...packFr.pos);
        satMesh.rotation.set(0, 0, -0.35);
        bodyPivot.add(satMesh);
        const claspGeo = makeRoundedBox(0.026 * S, 0.034 * S, 0.048 * S, 0.006 * S, { segments: 1, smoothness: 2.3 });
        const clasp = makeMesh('expedition_satchel_clasp', claspGeo, matMetal);
        clasp.position.set(0.042 * S, 0.010 * S, 0);
        satMesh.add(clasp);
    }

    // Standard Sockets & Analytical Colliders
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.030 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, 0.105 * S, 0.08 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', tongueHost, [mouthAnchor[0], mouthAnchor[1], mouthAnchor[2] + 0.08 * S], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_komodo_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_komodo_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });
    addAutoCollider(tailRes.mesh, { name: 'col_komodo_tail', type: 'capsule', parentNode: tailRes.tailPivot, layer: 'creature', axis: 'z' });

    const avgLegLen = (frontLegLen + rearLegLen) * 0.5;
    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(avgLegLen.toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4))
        }
    });
}