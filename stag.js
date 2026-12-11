// Asset: stag | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Woodland Stag (quadruped_creature · hybrid_skinned · branching antlers & forest regalia)
export const meta = {
    id: 'stag',
    name: 'Woodland Stag',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['stag', 'deer', 'wildlife', 'forest', 'quadruped', 'antlers'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'autumn_russet', options: ['autumn_russet', 'winter_frost', 'elder_spirit'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.34, min: 1.18, max: 1.50, step: 0.06 },
        antlerScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.6, max: 1.4, step: 0.1 },
        regaliaTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Autumn Monarch', values: { colorway: 'autumn_russet', accentColor: '', bodyLength: 1.34, antlerScale: 1.0, regaliaTier: 1, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Yearling', values: { colorway: 'autumn_russet', accentColor: '', bodyLength: 1.18, antlerScale: 0.6, regaliaTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Forest King', values: { colorway: 'elder_spirit', accentColor: '', bodyLength: 1.50, antlerScale: 1.4, regaliaTier: 3, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Spirit Stag', values: { colorway: 'elder_spirit', accentColor: '#00E5FF', bodyLength: 1.38, antlerScale: 1.2, regaliaTier: 2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tundra Frost Stag', values: { colorway: 'winter_frost', accentColor: '#FF9E2C', bodyLength: 1.28, antlerScale: 1.1, regaliaTier: 2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['woodland_doe', 'forest_ranger', 'ancient_oak_tree', 'mossy_forest_boulder'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll,
        makeSkinnedLimb, makeConformedLimbCuff, makeSculptedPawOrHoof,
        makeTaperedTube, makeCurvedPatch, makeSmoothBlob, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, blendSeamNormals,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['autumn_russet', 'winter_frost', 'elder_spirit'], 'autumn_russet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.18, 1.50, 1.34);
    const antlerScale = clamp(options.antlerScale, 0.6, 1.4, 1.0);
    const regaliaTier = clampInt(options.regaliaTier, 0, 3, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, antlerScale, regaliaTier, nightMode, scale: S });

    const PALETTES = {
        autumn_russet: {
            coat: '#8E532E', cream: '#EEDEC8', dark: '#362419', antler: '#CDB99B',
            leather: '#5A3A22', cloth: '#3B6E4C', brass: '#D4A24C', eye: '#5E3818', gem: '#FF9E2C'
        },
        winter_frost: {
            coat: '#8D99A6', cream: '#EEF4FA', dark: '#2E3640', antler: '#DCD8CE',
            leather: '#4C3D34', cloth: '#2F6FD6', brass: '#B8C4D0', eye: '#2C5C8A', gem: '#6CE5FF'
        },
        elder_spirit: {
            coat: '#E6E1D6', cream: '#FFF8EC', dark: '#3A3E4A', antler: '#DFC79A',
            leather: '#4E3524', cloth: '#2E6F40', brass: '#E2B857', eye: '#1F7A6E', gem: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.autumn_russet;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.24 * S,
        chestRy: 0.28 * S,
        hipY: 0.86 * S,
        frontZ: bodyLength * 0.33 * S,
        rearZ: -bodyLength * 0.33 * S,
        saddleZ: 0.01 * S,
        headLen: 0.42 * S,
        neckH: 0.52 * S,
        neckFwd: 0.31 * S,
        antlerS: antlerScale * S,
        regaliaTier
    });

    const matCoat = makeMat('mat_stag_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.62, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matCream = makeMat('mat_stag_cream', 'organic_skin', {
        color: pal.cream, roughness: 0.72, metalness: 0.01, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matDark = makeMat('mat_stag_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.38, metalness: 0.06, microKind: 'horn_bone'
    });
    const matAntler = makeMat('mat_stag_antler', 'stone_mineral', {
        color: pal.antler, roughness: 0.50, metalness: 0.04, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matLeather = makeMat('mat_stag_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_stag_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.01, microKind: 'cloth'
    });
    const matBrass = makeMat('mat_stag_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGem = makeMat('mat_stag_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_stag_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B4C38';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.47, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E8C56E';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.04;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.74);
        ctx.lineTo(w * 0.5, h * 0.30);
        ctx.moveTo(w * 0.5, h * 0.54);
        ctx.lineTo(w * 0.32, h * 0.38);
        ctx.moveTo(w * 0.5, h * 0.54);
        ctx.lineTo(w * 0.68, h * 0.38);
        ctx.moveTo(w * 0.38, h * 0.44);
        ctx.lineTo(w * 0.34, h * 0.28);
        ctx.moveTo(w * 0.62, h * 0.44);
        ctx.lineTo(w * 0.66, h * 0.28);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.autumn_russet;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_stag_coat) matByName.mat_stag_coat.color.set(p.coat);
        if (matByName.mat_stag_cream) matByName.mat_stag_cream.color.set(p.cream);
        if (matByName.mat_stag_dark) matByName.mat_stag_dark.color.set(p.dark);
        if (matByName.mat_stag_antler) matByName.mat_stag_antler.color.set(p.antler);
        if (matByName.mat_stag_leather) matByName.mat_stag_leather.color.set(p.leather);
        if (matByName.mat_stag_cloth) matByName.mat_stag_cloth.color.set(p.cloth);
        if (matByName.mat_stag_brass) matByName.mat_stag_brass.color.set(p.brass);
        if (matByName.mat_stag_gem) {
            matByName.mat_stag_gem.color.set(g);
            setDayEmissive(matByName.mat_stag_gem, g, 0.22);
            setNightEmissive(matByName.mat_stag_gem, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-35, 35], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.82, 0.90, 0.045 * S, {
        dorsalRidge: 0.05, sternalKeel: 0.14, bellyFlat: 0.06,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.05, flankTuck: 0.12, haunchFlare: 0.16 }
    });
    const torsoMesh = markNamedPart(makeMesh('stag_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 22, radialSeg: 16 }), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Ventral cream belly countershading
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.42, L.len * 0.62, 0.012 * S, 2.2, 0.25, { segX: 6, segY: 3, oval: 0.65 });
    const bellyMesh = makeMesh('stag_belly_patch', bellyGeo, matCream);
    bellyMesh.position.set(0, sMid.botY + 0.008 * S, L.saddleZ + 0.02 * S);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bodyPivot.add(bellyMesh);

    // Classic white deer rump escutcheon patch (back_34 focal detail)
    const rumpGeo = makeCurvedPatch(sRear.rx * 1.38, sRear.ry * 1.25, 0.012 * S, 2.5, 1.4, { segX: 6, segY: 4, oval: 0.72 });
    const rumpMesh = makeMesh('stag_rump_patch', rumpGeo, matCream);
    rumpMesh.position.set(0, sRear.cy + 0.02 * S, -L.halfL * 0.92);
    rumpMesh.rotation.y = Math.PI;
    bodyPivot.add(rumpMesh);

    // Static muscular scapula & haunch transition masses blended cleanly into torso
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.115 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.72, scaleY: 1.25, scaleZ: 1.05, seed: sgn > 0 ? 11 : 17 });
        const scapMesh = makeMesh(`stag_scapula_${side}`, scapGeo, matCoat);
        scapMesh.position.set(sgn * (sFront.rx * 0.74), sFront.cy - 0.01 * S, L.frontZ + 0.02 * S);
        bodyPivot.add(scapMesh);
        blendSeamNormals(scapMesh, null, torsoMesh, null, 0.05 * S);

        const haunchGeo = makeSmoothBlob(0.13 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.74, scaleY: 1.22, scaleZ: 1.15, seed: sgn > 0 ? 23 : 29 });
        const haunchMesh = makeMesh(`stag_haunch_${side}`, haunchGeo, matCoat);
        haunchMesh.position.set(sgn * (sRear.rx * 0.72), sRear.cy - 0.01 * S, L.rearZ - 0.01 * S);
        bodyPivot.add(haunchMesh);
        blendSeamNormals(haunchMesh, null, torsoMesh, null, 0.05 * S);
    }

    // Subtle flank dapple markings (conformed via evalSurfaceFrameAt)
    const dappleCoords = [
        [0.14, 0.92], [-0.08, 0.85], [-0.26, 0.95], [0.02, 1.12], [-0.18, 1.15]
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (const [idx, [zFrac, ang]] of dappleCoords.entries()) {
            const zSpot = zFrac * L.halfL * 0.75;
            const frame = torsoSpec.evalSurfaceFrameAt(zSpot, sgn * ang, -0.002 * S);
            const rSpot = (0.022 + (idx % 2) * 0.006) * S;
            const spotGeo = makeSmoothBlob(rSpot, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.42, scaleY: 0.9, scaleZ: 1.25, seed: 40 + idx * 7 + (sgn > 0 ? 1 : 3) });
            const spotMesh = makeMesh(`stag_spot_${side}_${idx}`, spotGeo, matCream);
            spotMesh.position.set(...frame.pos);
            spotMesh.rotation.set(0, sgn * 0.12, -sgn * (ang - Math.PI * 0.5));
            bodyPivot.add(spotMesh);
        }
    }

    // Neck & shaggy winter throat ruff
    const headSpec = {
        headProfile: 'equine_horse', headLen: L.headLen,
        craniumW: 0.185 * S, craniumH: 0.195 * S,
        snoutW: 0.088 * S, snoutH: 0.092 * S, snoutDrop: 0.028 * S,
        browRidge: 0.024, cheekboneFlare: 0.04
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S, name: 'stag_neck', zNeck: L.halfL * 0.82,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.145 * S, rMid: 0.112 * S, rTip: 0.084 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    // Ventral shaggy throat ruff tufts via evalNeckSurfaceAt(u, Math.PI, ...)
    const throatSpecs = [
        [0.18, 0.095, 0.12], [0.40, 0.082, 0.105], [0.64, 0.068, 0.088]
    ];
    for (const [idx, [u, rTuft, lenTuft]] of throatSpecs.entries()) {
        const info = neckRes.evalNeckSurfaceAt(u, Math.PI, -0.008 * S);
        const ruffGeo = makeSmoothBlob(rTuft * S, { wSeg: 9, hSeg: 7, amp: 0.12, scaleX: 0.88, scaleY: 1.25, scaleZ: lenTuft / rTuft, seed: 71 + idx * 5 });
        const ruffMesh = makeMesh(`stag_throat_ruff_${idx}`, ruffGeo, idx === 0 ? matDark : matCream);
        ruffMesh.position.set(...info.localPos);
        ruffMesh.rotation.set(info.rotX + 0.15, 0, (rand() - 0.5) * 0.08);
        info.bone.add(ruffMesh);
    }

    // Dorsal neck mane ridge tufts via evalNeckAt(u, ...)
    for (const [idx, u] of [0.22, 0.48, 0.72].entries()) {
        const info = neckRes.evalNeckAt(u, -0.006 * S);
        const maneGeo = makeSmoothBlob((0.048 - idx * 0.006) * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 0.52, scaleY: 1.25, scaleZ: 1.35, seed: 95 + idx * 3 });
        const maneMesh = makeMesh(`stag_neck_mane_${idx}`, maneGeo, matDark);
        maneMesh.position.set(...info.localPos);
        maneMesh.rotation.set(-0.22, 0, 0);
        info.bone.add(maneMesh);
    }

    // Head, facial features, articulated cupped ears & branching stag antlers
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-45, 45], z: [-20, 20] }
    }));
    const headPitchRad = 0.76;
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [headPitchRad, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('stag_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matCoat, trim: matDark, nostril: matDark
    }, {
        faceHost: headOffset, archetypeRole: 'equine_horse',
        irisColor: pal.eye, pupilShape: 'horizontal', hasArticulatedJaw: false
    });

    // Chin/muzzle light cream highlight under lower jaw
    const chinPt = evalCreatureHeadPoint(headSpec, 0.76, 180, -0.006 * S);
    const chinGeo = makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 0.85, scaleY: 0.55, scaleZ: 1.45, seed: 109 });
    const chinMesh = makeMesh('stag_chin_patch', chinGeo, matCream);
    chinMesh.position.set(...chinPt);
    headOffset.add(chinMesh);

    // Articulated cupped deer ears (counter-pitched upright inside zeroed ear_*_pivot)
    const earOuterPts = [
        [0, 0], [0.032 * S, 0.045 * S], [0.036 * S, 0.115 * S], [0.016 * S, 0.175 * S],
        [0, 0.195 * S], [-0.016 * S, 0.175 * S], [-0.036 * S, 0.115 * S], [-0.032 * S, 0.045 * S]
    ];
    const earInnerPts = [
        [0, 0.025 * S], [0.020 * S, 0.055 * S], [0.022 * S, 0.115 * S], [0.009 * S, 0.155 * S],
        [0, 0.168 * S], [-0.009 * S, 0.155 * S], [-0.022 * S, 0.115 * S], [-0.020 * S, 0.055 * S]
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalCreatureHeadPoint(headSpec, 0.14, sgn * 58, -0.012 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earAnchor, {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-20, 25], y: [-25, 25], z: [-18, 18] }
        }));
        const earOff = makeOffsetGroup(earPivot, `ear_${side}_offset`, {
            rot: [-headPitchRad * 0.78 - 0.12, sgn * 0.28, -sgn * 0.46]
        });
        const earOuterMesh = makeMesh(`stag_ear_outer_${side}`, makeBeveledExtrude(earOuterPts, 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S }), matCoat);
        const earInnerMesh = makeMesh(`stag_ear_inner_${side}`, makeBeveledExtrude(earInnerPts, 0.006 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.004 * S }), matCream);
        earInnerMesh.position.set(0, 0, 0.008 * S);
        earOff.add(earOuterMesh, earInnerMesh);
    }

    // Majestic branching stag antlers (with hero asymmetry: right antler forest ribbon & charm)
    const aS = L.antlerS;
    const burrProfile = [
        [0, 0], [0.026 * S, 0], [0.032 * S, 0.010 * S], [0.024 * S, 0.022 * S],
        [0.019 * S, 0.032 * S], [0, 0.032 * S]
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pedPos = evalCreatureHeadPoint(headSpec, 0.24, sgn * 34, -0.012 * S);
        const antlerGrp = makeGroup(`stag_antler_${side}_group`);
        antlerGrp.position.set(...pedPos);
        antlerGrp.rotation.set(-headPitchRad + 0.04, 0, 0);
        headOffset.add(antlerGrp);

        const burrMesh = makeMesh(`stag_antler_burr_${side}`, makeLatheProfile(burrProfile, 10), matAntler);
        antlerGrp.add(burrMesh);

        // Main sweeping beam
        const beamPts = [
            [0, 0.012 * S, 0],
            [sgn * 0.065 * aS, 0.14 * aS, -0.03 * aS],
            [sgn * 0.175 * aS, 0.29 * aS, -0.07 * aS],
            [sgn * 0.245 * aS, 0.44 * aS, -0.04 * aS],
            [sgn * 0.215 * aS, 0.58 * aS, 0.04 * aS]
        ];
        const beamRadii = [0.019 * S, 0.017 * S, 0.014 * S, 0.011 * S, 0.005 * S];
        const beamMesh = markNamedPart(makeMesh(`stag_antler_beam_${side}`, makeTaperedTube(beamPts, beamRadii, 16, 8), matAntler));
        antlerGrp.add(beamMesh);

        // Brow tine (forward sweep; left side slightly shorter for organic wild asymmetry)
        const browScale = side === 'l' ? 0.86 : 1.0;
        const browPts = [
            [sgn * 0.038 * aS, 0.088 * aS, -0.015 * aS],
            [sgn * 0.055 * aS, 0.125 * aS, 0.085 * aS * browScale],
            [sgn * 0.045 * aS, 0.185 * aS * browScale, 0.155 * aS * browScale]
        ];
        antlerGrp.add(makeMesh(`stag_antler_brow_${side}`, makeTaperedTube(browPts, [0.013 * S, 0.009 * S, 0.004 * S], 10, 7), matAntler));

        // Trez tine (mid-beam forward/upward fork)
        const trezPts = [
            [sgn * 0.148 * aS, 0.252 * aS, -0.060 * aS],
            [sgn * 0.175 * aS, 0.345 * aS, 0.035 * aS],
            [sgn * 0.155 * aS, 0.445 * aS, 0.085 * aS]
        ];
        antlerGrp.add(makeMesh(`stag_antler_trez_${side}`, makeTaperedTube(trezPts, [0.012 * S, 0.008 * S, 0.0038 * S], 10, 7), matAntler));

        // Royal crown rear fork
        const royalPts = [
            [sgn * 0.228 * aS, 0.398 * aS, -0.052 * aS],
            [sgn * 0.295 * aS, 0.495 * aS, -0.105 * aS],
            [sgn * 0.315 * aS, 0.595 * aS, -0.095 * aS]
        ];
        antlerGrp.add(makeMesh(`stag_antler_royal_${side}`, makeTaperedTube(royalPts, [0.011 * S, 0.0075 * S, 0.0035 * S], 10, 7), matAntler));

        // Inner crown prong
        const innerPts = [
            [sgn * 0.236 * aS, 0.455 * aS, -0.030 * aS],
            [sgn * 0.165 * aS, 0.525 * aS, -0.025 * aS],
            [sgn * 0.125 * aS, 0.595 * aS, -0.010 * aS]
        ];
        antlerGrp.add(makeMesh(`stag_antler_inner_${side}`, makeTaperedTube(innerPts, [0.0095 * S, 0.0065 * S, 0.0032 * S], 8, 6), matAntler));

        // Hero asymmetric right-antler hanging forest charm & braided cord
        if (side === 'r') {
            const cordPts = [
                [sgn * 0.165 * aS, 0.278 * aS, -0.065 * aS],
                [sgn * 0.178 * aS, 0.215 * aS, -0.055 * aS],
                [sgn * 0.185 * aS, 0.165 * aS, -0.045 * aS]
            ];
            antlerGrp.add(makeMesh('stag_antler_charm_cord', makeTaperedTube(cordPts, [0.007 * S, 0.0045 * S, 0.0045 * S], 8, 6), matLeather));
            const charmGem = makeMesh('stag_antler_charm_gem', makeRoundedBox(0.024 * S, 0.036 * S, 0.016 * S, 0.006 * S, 1, 2.3), matGem);
            charmGem.position.set(sgn * 0.185 * aS, 0.152 * aS, -0.045 * aS);
            antlerGrp.add(charmGem);
        }

        // Elder Monarch antler brass rune rings (regaliaTier >= 3)
        if (L.regaliaTier >= 3) {
            const runeRing = makeMesh(`stag_antler_ring_${side}`, makeLatheProfile([
                [0.016 * S, -0.012 * S], [0.022 * S, -0.010 * S], [0.022 * S, 0.010 * S], [0.016 * S, 0.012 * S], [0.016 * S, -0.012 * S]
            ], 10), matBrass);
            runeRing.position.set(sgn * 0.175 * aS, 0.29 * aS, -0.07 * aS);
            runeRing.rotation.set(0.18, 0, -sgn * 0.42);
            antlerGrp.add(runeRing);
        }
    }

    // 4 digitigrade quadruped legs with sculpted hooves (all 4 planted cleanly on y = 0)
    const deg = Math.PI / 180;
    const legRefs = [];
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -20;
        const lowerX = isFront ? -14 : 40;
        const ankleX = isFront ? -8 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.40 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.24;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.055 * S) / Math.max(0.6, cosSum);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.40,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.24,
                rTop: (isFront ? 0.088 : 0.098) * S,
                chubbyFlare: 0.16,
                rJoint: 0.052 * S,
                rEnd: 0.038 * S,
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

            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', {
                primary: matCoat, claw: matDark
            }, { scale: S * 0.88 });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);

            if (L.regaliaTier >= 3) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.22, yEndFrac: 0.76,
                    clearance: 0.010 * S, flareTop: 0.008 * S, flareBot: 0.005 * S
                });
                leg.lowerAttachFrame.add(makeMesh(`stag_greave_${prefix}${side}`, greaveGeo, matBrass));
            }
            legRefs.push({ isFront, totalDrop });
        }
    }

    // Short sculpted white-tailed deer tail (2 skinned bones)
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCream, {
        scale: S, style: 'terrestrial', name: 'stag_tail',
        points: [[0, 0, 0], [0, -0.045 * S, -0.095 * S], [0, -0.12 * S, -0.135 * S]],
        radii: [0.044 * S, 0.056 * S, 0.020 * S], boneCount: 2, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-35, 35] } });
    }
    const tailTopGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.78, scaleY: 0.55, scaleZ: 1.55, seed: 131 });
    const tailTopMesh = makeMesh('stag_tail_dorsal_tuft', tailTopGeo, matCoat);
    tailTopMesh.position.set(0, 0.012 * S, -0.055 * S);
    tailRes.bones[0].add(tailTopMesh);

    // Structure Tier >= 1: Leather ranger collar & circular forest crest medallion
    if (L.regaliaTier >= 1) {
        const collarInfo = neckRes.evalNeckAt(0.18, 0);
        const rCollar = collarInfo.radius + 0.012 * S;
        const collarPts = [];
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            collarPts.push([Math.cos(ang) * rCollar, Math.sin(ang) * rCollar * 0.22, Math.sin(ang) * rCollar]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.016 * S, 18, 8, { closed: true, profile: 'strap', aspect: 1.4 });
        const collarMesh = markNamedPart(makeMesh('stag_neck_collar', collarGeo, matLeather));
        collarMesh.position.set(...collarInfo.localPos);
        collarMesh.rotation.x = 0.42;
        collarInfo.bone.add(collarMesh);

        const medPts = [];
        const rMed = 0.052 * S;
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            medPts.push([Math.cos(a) * rMed, Math.sin(a) * rMed]);
        }
        const medMesh = markNamedPart(makeMesh('stag_crest_medallion', makeBeveledExtrude(medPts, 0.014 * S, 0.004 * S, { axis: 'z' }), matBrass));
        const chestInfo = neckRes.evalNeckSurfaceAt(0.14, Math.PI, 0.014 * S);
        medMesh.position.set(chestInfo.localPos[0], chestInfo.localPos[1] - 0.035 * S, chestInfo.localPos[2] + 0.018 * S);
        medMesh.rotation.x = 0.18;
        chestInfo.bone.add(medMesh);
        mountSurfaceDecal('stag_crest_decal', medMesh, matCrestDecal, [rMed * 1.72, rMed * 1.72], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });
    }

    // Structure Tier >= 2: Conformed woodland saddle blanket & asymmetric flank bedroll
    if (L.regaliaTier >= 2) {
        const blanketGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.21 * S, L.saddleZ + 0.21 * S, {
            thickness: 0.018 * S, clearance: 0.006 * S, spanAngleDeg: 118
        });
        bodyPivot.add(markNamedPart(makeMesh('stag_woodland_blanket', blanketGeo, matCloth)));

        const cinchPts = [];
        for (let i = 0; i <= 14; i++) {
            const ang = -Math.PI + (i / 14) * Math.PI * 2;
            cinchPts.push(torsoSpec.evalSurfaceAt(L.saddleZ + 0.02 * S, ang, 0.022 * S));
        }
        bodyPivot.add(makeMesh('stag_girth_strap', makeTaperedTube(cinchPts, 0.012 * S, 20, 6, { closed: true, profile: 'strap', aspect: 1.6 }), matLeather));

        buildSaddleBedroll('stag_bedroll_r', torsoSpec, {
            cloth: matCloth, strap: matLeather, buckle: matBrass
        }, {
            scale: S * 0.92, zCenter: L.saddleZ - 0.23 * S,
            placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });
    }

    // Structure Tier >= 3: Elder Monarch brass brow chamfron & glowing forehead spirit gem
    if (L.regaliaTier >= 3) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.24, tEnd: 0.76, clearance: 0.012 * S, thickness: 0.011 * S, spanAngleDeg: 68
        });
        headOffset.add(markNamedPart(makeMesh('stag_elder_chamfron', chamfronGeo, matBrass)));

        const browGemPt = evalCreatureHeadPoint(headSpec, 0.34, 0, 0.030 * S);
        const browGem = makeMesh('stag_brow_gem', makeRoundedBox(0.032 * S, 0.040 * S, 0.020 * S, 0.008 * S, 1, 2.4), matGem);
        browGem.position.set(...browGemPt);
        headOffset.add(browGem);
    }

    // Standard quadruped_creature sockets & colliders
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, (L.regaliaTier >= 2 ? 0.030 : 0.014) * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    const headTopPt = evalCreatureHeadPoint(headSpec, 0.22, 0, 0.04 * S);
    addSocket('head_top', headOffset, headTopPt, [-headPitchRad, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthPt = evalCreatureHeadPoint(headSpec, 0.96, 180, 0.02 * S);
    addSocket('mouth_fx', headOffset, mouthPt, [-headPitchRad, 0, 0], { accepts: ['vfx_breath'] });
    const bagPt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.14 * S, -Math.PI * 0.42, 0.025 * S);
    addSocket('saddlebag_r', bodyPivot, bagPt, [0, -Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(torsoMesh, { name: 'col_stag_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_stag_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

    const frontLegLen = legRefs.find(r => r.isFront)?.totalDrop || (L.hipY - 0.06 * S);
    const rearLegLen = legRefs.find(r => !r.isFront)?.totalDrop || (L.hipY - 0.06 * S);

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontLegLen + rearLegLen) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4))
        }
    });
}