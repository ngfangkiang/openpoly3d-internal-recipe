// Asset: coral_reef_leviathan_sea_dragon | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2C aquatic_flyer) | Rig: aquatic_flyer | Pivot: center
// Style: vinyl_chibi coral-armored sea-dragon with skinned neck/tail, coral crown & localized bioluminescence

export const meta = {
    id: 'coral_reef_leviathan_sea_dragon',
    name: 'Coral-Reef Leviathan Sea-Dragon',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'bioluminescent_lure', 'coral_armor'],
    sceneTags: ['aquatic', 'leviathan', 'sea_dragon', 'coral_reef', 'underwater', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunlit_coral', options: ['sunlit_coral', 'abyssal_jade', 'royal_anemone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.48, min: 1.24, max: 1.72, step: 0.12 },
        finSpan: { type: 'number', group: 'proportion', default: 0.56, min: 0.42, max: 0.72, step: 0.06 },
        crestStyle: { type: 'select', group: 'structure', default: 'staghorn_crown', options: ['staghorn_crown', 'angler_lantern', 'sleek_kelp'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sunlit Reef Sovereign',
            values: { colorway: 'sunlit_coral', accentColor: '', bodyLength: 1.48, finSpan: 0.56, crestStyle: 'staghorn_crown', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Kelp Juvenile',
            values: { colorway: 'royal_anemone', accentColor: '', bodyLength: 1.24, finSpan: 0.42, crestStyle: 'sleek_kelp', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Elder Trench Wyrm',
            values: { colorway: 'abyssal_jade', accentColor: '', bodyLength: 1.72, finSpan: 0.72, crestStyle: 'staghorn_crown', nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Abyssal Lantern Hunt',
            values: { colorway: 'abyssal_jade', accentColor: '#00E5FF', bodyLength: 1.54, finSpan: 0.60, crestStyle: 'angler_lantern', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Anemone Lantern Glider',
            values: { colorway: 'royal_anemone', accentColor: '#FF9E2C', bodyLength: 1.36, finSpan: 0.66, crestStyle: 'angler_lantern', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['bioluminescent_reef_shrine', 'sunken_pearl_chest', 'abyssal_tide_trident', 'kelp_forest_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, buildCreatureNeck, makeCreatureHeadLoft, evalCreatureHeadPoint,
        buildCreatureFacialFeatures, buildCreatureFin, buildCreatureTail,
        makeTaperedTube, makeCurvedPatch, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunlit_coral', 'abyssal_jade', 'royal_anemone'], 'sunlit_coral');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.24, 1.72, 1.48);
    const finSpan = clamp(options.finSpan, 0.42, 0.72, 0.56);
    const crestStyle = pick(options.crestStyle, ['staghorn_crown', 'angler_lantern', 'sleek_kelp'], 'staghorn_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, finSpan, crestStyle, nightMode, scale: S });

    const PALETTES = {
        sunlit_coral: {
            body: '#D95443', belly: '#F4DFC2', fin: '#E89238',
            coral: '#F07264', horn: '#FFF2DA', brass: '#D4A24C', glow: '#00E5FF'
        },
        abyssal_jade: {
            body: '#1B6B68', belly: '#99C9C0', fin: '#2EA89C',
            coral: '#E07B5F', horn: '#EBF5EC', brass: '#CFA052', glow: '#00E5FF'
        },
        royal_anemone: {
            body: '#563D8A', belly: '#E6D4F0', fin: '#D95C88',
            coral: '#F29B52', horn: '#FFF0E6', brass: '#D8A954', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sunlit_coral;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.23 * S,
        chestRy: 0.27 * S,
        neckH: 0.16 * S,
        neckFwd: 0.24 * S,
        headLen: 0.48 * S,
        craniumW: 0.30 * S,
        craniumH: 0.26 * S,
        snoutW: 0.21 * S,
        snoutH: 0.15 * S,
        finSpan: finSpan * S,
        tailLen: 0.84 * S,
        rPearl: 0.022 * S,
        rRing: 0.068 * S
    });

    const matBody = makeMat('mat_dragon_scale', 'organic_skin', {
        color: pal.body, roughness: 0.38, metalness: 0.08, microKind: 'scales', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_dragon_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.50, metalness: 0.02, aoMode: 'warm'
    });
    const matFin = makeMat('mat_dragon_fin', 'secondary_trim', {
        color: pal.fin, roughness: 0.46, metalness: 0.04, aoMode: 'warm'
    });
    const matCoral = makeMat('mat_coral_crust', 'stone_mineral', {
        color: pal.coral, roughness: 0.88, metalness: 0.02, microKind: 'stone', aoMode: 'warm'
    });
    const matHorn = makeMat('mat_pearl_horn', 'secondary_trim', {
        color: pal.horn, roughness: 0.30, metalness: 0.14, microKind: 'horn_bone'
    });
    const matBrass = makeMat('mat_brass_ring', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_bio_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matCrestDecal = makeCanvasDecal('mat_reef_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = '#FFF2DA';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.38, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.032;
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * w * 0.12, cy + Math.sin(a) * w * 0.12);
            ctx.lineTo(cx + Math.cos(a) * w * 0.31, cy + Math.sin(a) * w * 0.31);
            ctx.stroke();
        }
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.11, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.34, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunlit_coral;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dragon_scale) matByName.mat_dragon_scale.color.set(p.body);
        if (matByName.mat_dragon_belly) matByName.mat_dragon_belly.color.set(p.belly);
        if (matByName.mat_dragon_fin) matByName.mat_dragon_fin.color.set(p.fin);
        if (matByName.mat_coral_crust) matByName.mat_coral_crust.color.set(p.coral);
        if (matByName.mat_pearl_horn) matByName.mat_pearl_horn.color.set(p.horn);
        if (matByName.mat_brass_ring) matByName.mat_brass_ring.color.set(p.brass);
        if (matByName.mat_bio_glow) {
            matByName.mat_bio_glow.color.set(g);
            setDayEmissive(matByName.mat_bio_glow, g, 0.45);
            setNightEmissive(matByName.mat_bio_glow, g, 1.65);
        }
        if (matByName.mat_reef_crest_decal) {
            setDayEmissive(matByName.mat_reef_crest_decal, g, 0.25);
            setNightEmissive(matByName.mat_reef_crest_decal, g, 1.15);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-25, 25] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.76, 0.58, 0.04 * S, {
        dorsalRidge: 0.14, sternalKeel: 0.16,
        muscleProfile: { pectoralBulge: 0.08, ribFluting: 0.04, flankTuck: 0.06, haunchFlare: 0.06 }
    });
    const torsoMesh = markNamedPart(makeMesh('sea_dragon_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 26, radialSeg: 18 }), matBody));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.48);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.52);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.24, L.len * 0.58, 0.011 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyMesh = makeMesh('sea_dragon_belly_plate', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, 0);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    const scuteZs = [0.46, 0.26, 0.06, -0.14, -0.34, -0.52];
    for (let i = 0; i < scuteZs.length; i++) {
        const zPos = L.halfL * scuteZs[i];
        const sl = torsoSpec.evalAtZ(zPos);
        const scuteGeo = makeCurvedPatch(sl.rx * 1.12, 0.085 * S, 0.012 * S, 1 / (sl.rx * 0.92), 0.25, { oval: 0.72, segX: 8, segY: 4 });
        const scute = makeMesh(`ventral_scute_${i + 1}`, scuteGeo, matBelly);
        scute.rotation.x = Math.PI * 0.5 + 0.08;
        scute.position.set(0, sl.botY - 0.003 * S, zPos);
        bodyPivot.add(scute);
        scuteGeo.dispose();
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let g = 0; g < 3; g++) {
            const gz = L.halfL * (0.58 - g * 0.11);
            const gp = torsoSpec.evalSurfaceAt(gz, sgn * (94 * Math.PI / 180), 0.004 * S);
            const gGeo = makeTaperedTube(
                [[0, 0.068 * S, 0.016 * S], [sgn * 0.012 * S, 0, 0], [0, -0.068 * S, 0.016 * S]],
                [0.008 * S, 0.014 * S, 0.008 * S], 8, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] }
            );
            const gill = makeMesh(`gill_slit_${tag}_${g + 1}`, gGeo, matFin);
            gill.position.set(gp[0], gp[1], gp[2]);
            bodyPivot.add(gill);
            gGeo.dispose();
        }

        const photZs = [0.44, 0.22, 0.0, -0.22, -0.44];
        for (let pIdx = 0; pIdx < photZs.length; pIdx++) {
            const pPt = torsoSpec.evalSurfaceAt(L.halfL * photZs[pIdx], sgn * (82 * Math.PI / 180), 0.004 * S);
            const pGeo = makeFaceted(new THREE.OctahedronGeometry((0.019 - pIdx * 0.0015) * S, 0));
            const pMesh = makeMesh(`photophore_${tag}_${pIdx + 1}`, pGeo, matGlow, false);
            pMesh.position.set(pPt[0], pPt[1], pPt[2]);
            pMesh.scale.set(0.65, 0.85, 1.35);
            bodyPivot.add(pMesh);
        }
    }

    const coralClusters = [
        { z: L.halfL * 0.34, ang: 0.42, h: 0.17 * S, r: 0.026 * S, leanX: 0.06 * S, name: 'coral_shoulder_l' },
        { z: L.halfL * 0.24, ang: 0.56, h: 0.13 * S, r: 0.020 * S, leanX: 0.09 * S, name: 'coral_shoulder_sub_l' },
        { z: L.halfL * 0.08, ang: -0.34, h: 0.11 * S, r: 0.018 * S, leanX: -0.05 * S, name: 'coral_mid_r' },
        { z: -L.halfL * 0.24, ang: 0.30, h: 0.12 * S, r: 0.019 * S, leanX: 0.04 * S, name: 'coral_rear_l' },
        { z: -L.halfL * 0.42, ang: -0.28, h: 0.10 * S, r: 0.016 * S, leanX: -0.04 * S, name: 'coral_croup_r' }
    ];
    for (const c of coralClusters) {
        const basePt = torsoSpec.evalSurfaceAt(c.z, c.ang, -0.022 * S);
        const tilt = (rand() - 0.5) * 0.12;
        const trunkGeo = makeTaperedTube(
            [[0, 0, 0], [c.leanX * 0.45, c.h * 0.55, -0.03 * S], [c.leanX, c.h, -0.08 * S]],
            [c.r, c.r * 0.72, c.r * 0.46], 8, 6
        );
        const trunk = makeMesh(c.name, trunkGeo, matCoral);
        trunk.position.set(basePt[0], basePt[1], basePt[2]);
        trunk.rotation.z = tilt;
        bodyPivot.add(trunk);
        trunkGeo.dispose();

        const tineGeo = makeTaperedTube(
            [[c.leanX * 0.42, c.h * 0.48, -0.02 * S], [c.leanX * 1.15, c.h * 0.78, 0.03 * S]],
            [c.r * 0.58, c.r * 0.34], 6, 5
        );
        const tine = makeMesh(`${c.name}_tine`, tineGeo, matCoral);
        tine.position.set(basePt[0], basePt[1], basePt[2]);
        tine.rotation.z = tilt;
        bodyPivot.add(tine);
        tineGeo.dispose();
    }

    const asymPearlPt = torsoSpec.evalSurfaceAt(L.halfL * 0.30, 0.48, 0.016 * S);
    const asymPearlGeo = makeSmoothBlob(L.rPearl * 1.25, { wSeg: 10, hSeg: 8, amp: 0.06, seed: 19 });
    const asymPearl = makeMesh('asymmetric_reef_pearl_l', asymPearlGeo, matGlow, false);
    asymPearl.position.set(asymPearlPt[0], asymPearlPt[1], asymPearlPt[2]);
    bodyPivot.add(asymPearl);
    asymPearlGeo.dispose();

    const ringPt = torsoSpec.evalSurfaceAt(L.halfL * 0.38, -0.62, 0.012 * S);
    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.014 * S, 8, 18);
    const ringMesh = makeMesh('sunken_brass_collar_ring_r', ringGeo, matBrass);
    ringMesh.position.set(ringPt[0], ringPt[1], ringPt[2]);
    ringMesh.rotation.set(0.35, -0.55, 0.62);
    bodyPivot.add(ringMesh);
    ringGeo.dispose();

    const dorsalPlateGeo = makeSmoothBlob(0.082 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.15, scaleY: 0.36, scaleZ: 1.25, seed: 7 });
    const dorsalPlate = makeMesh('dorsal_medallion_plate', dorsalPlateGeo, matCoral);
    dorsalPlate.position.set(0, sFront.topY - 0.008 * S, L.halfL * 0.50);
    bodyPivot.add(dorsalPlate);
    dorsalPlateGeo.dispose();
    mountSurfaceDecal('reef_crest_emblem', dorsalPlate, matCrestDecal, [0.12 * S, 0.12 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: bodyPivot
    });

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matBody, {
        scale: S, zNeck: L.halfL * 0.78, embedChest: 0.08 * S, embedHead: 0.04 * S,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.62, rMid: L.chestRy * 0.50, rTip: L.chestRy * 0.42,
        craniumW: L.craniumW, craniumH: L.craniumH, boneCount: 3,
        name: 'sea_dragon_neck', pivotName: 'neck_pivot', bonePrefix: 'neck'
    });
    markNamedPart(neckRes.neckPivot);
    for (const nb of neckRes.bones) {
        registerJoint(nb, { role: 'neck_flex', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 20], y: [-28, 28] } });
    }
    for (let i = 0; i < 3; i++) {
        const u = 0.25 + i * 0.25;
        const throatSample = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.006 * S);
        const tPlateGeo = makeCurvedPatch(throatSample.radius * 1.35, 0.055 * S, 0.010 * S, 1 / (throatSample.radius * 0.95), 0.15, { oval: 0.75, segX: 6, segY: 3 });
        const tPlate = makeMesh(`neck_throat_scute_${i + 1}`, tPlateGeo, matBelly);
        tPlate.position.set(throatSample.localPos[0], throatSample.localPos[1], throatSample.localPos[2]);
        tPlate.rotation.x = throatSample.rotX;
        throatSample.bone.add(tPlate);
        tPlateGeo.dispose();

        const dorsalSample = neckRes.evalNeckAt(u, 0.006 * S);
        const nSpineGeo = makeTaperedTube([[0, -0.012 * S, 0], [0, 0.068 * S, -0.045 * S]], [0.016 * S, 0.005 * S], 6, 5);
        const nSpine = makeMesh(`neck_dorsal_spine_${i + 1}`, nSpineGeo, matHorn);
        nSpine.position.set(dorsalSample.localPos[0], dorsalSample.localPos[1], dorsalSample.localPos[2]);
        dorsalSample.bone.add(nSpine);
        nSpineGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, neckRes.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const headSpec = {
        headProfile: 'abyssal_predator', headLen: L.headLen,
        craniumW: L.craniumW, craniumH: L.craniumH,
        snoutW: L.snoutW, snoutH: L.snoutH,
        snoutDrop: 0.025 * S, browRidge: 0.16, cheekboneFlare: 0.14
    };
    const headMesh = markNamedPart(makeMesh('sea_dragon_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matBody, trim: matFin, horn: matHorn, teeth: matHorn
    }, {
        archetypeRole: 'abyssal_predator', irisColor: glowHex, pupilShape: 'slit',
        jawOpenRatio: 0.20, hasArticulatedJaw: true, fangPairs: 3
    });

    const barbelHost = face?.jawHost || face?.jawPivot || headPivot;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const barbGeo = makeTaperedTube(
            [
                [sgn * 0.048 * S, -0.022 * S, L.headLen * 0.42],
                [sgn * 0.105 * S, -0.072 * S, L.headLen * 0.30],
                [sgn * 0.135 * S, -0.105 * S, L.headLen * 0.10],
                [sgn * 0.112 * S, -0.118 * S, -L.headLen * 0.08]
            ],
            [0.015 * S, 0.011 * S, 0.007 * S, 0.004 * S], 10, 6
        );
        barbelHost.add(makeMesh(`chin_barbel_${tag}`, barbGeo, matFin));
        barbGeo.dispose();

        const cheekPt = evalCreatureHeadPoint(headSpec, 0.34, sgn * 96, -0.015 * S);
        const cheekFinGeo = makeTaperedTube(
            [[0, 0, 0], [sgn * 0.095 * S, 0.018 * S, -0.09 * S], [sgn * 0.13 * S, 0.010 * S, -0.18 * S]],
            [0.022 * S, 0.018 * S, 0.006 * S], 8, 6, { profile: 'ribbon', aspect: 2.1, normalHint: [0, 1, 0] }
        );
        const cheekFin = makeMesh(`cheek_frill_${tag}`, cheekFinGeo, matFin);
        cheekFin.position.set(cheekPt[0], cheekPt[1], cheekPt[2]);
        headPivot.add(cheekFin);
        cheekFinGeo.dispose();
    }

    if (crestStyle === 'staghorn_crown') {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rootPt = evalCreatureHeadPoint(headSpec, 0.24, sgn * 36, -0.022 * S);
            const mainGeo = makeTaperedTube(
                [[0, 0, 0], [sgn * 0.065 * S, 0.11 * S, -0.08 * S], [sgn * 0.125 * S, 0.20 * S, -0.22 * S], [sgn * 0.155 * S, 0.24 * S, -0.32 * S]],
                [0.026 * S, 0.020 * S, 0.014 * S, 0.007 * S], 10, 6
            );
            const mainHorn = makeMesh(`staghorn_antler_${tag}`, mainGeo, matCoral);
            mainHorn.position.set(rootPt[0], rootPt[1], rootPt[2]);
            headPivot.add(mainHorn);
            mainGeo.dispose();

            const forkGeo = makeTaperedTube(
                [[sgn * 0.072 * S, 0.12 * S, -0.10 * S], [sgn * 0.145 * S, 0.18 * S, -0.08 * S], [sgn * 0.175 * S, 0.23 * S, -0.11 * S]],
                [0.015 * S, 0.010 * S, 0.006 * S], 6, 5
            );
            const fork = makeMesh(`staghorn_fork_${tag}`, forkGeo, matCoral);
            fork.position.set(rootPt[0], rootPt[1], rootPt[2]);
            headPivot.add(fork);
            forkGeo.dispose();

            const tipPearl = makeMesh(`staghorn_pearl_${tag}`, makeFaceted(new THREE.OctahedronGeometry(L.rPearl, 0)), matGlow, false);
            tipPearl.position.set(rootPt[0] + sgn * 0.155 * S, rootPt[1] + 0.245 * S, rootPt[2] - 0.32 * S);
            headPivot.add(tipPearl);
        }
        const browPt = evalCreatureHeadPoint(headSpec, 0.42, 0, -0.012 * S);
        const browCrestGeo = makeTaperedTube([[0, 0, 0], [0, 0.065 * S, -0.06 * S], [0, 0.085 * S, -0.14 * S]], [0.020 * S, 0.014 * S, 0.006 * S], 8, 6);
        const browCrest = makeMesh('crown_nasal_crest', browCrestGeo, matHorn);
        browCrest.position.set(browPt[0], browPt[1], browPt[2]);
        headPivot.add(browCrest);
        browCrestGeo.dispose();
    } else if (crestStyle === 'angler_lantern') {
        const lureBase = evalCreatureHeadPoint(headSpec, 0.32, 0, -0.02 * S);
        const stalkGeo = makeTaperedTube(
            [
                [0, 0, 0],
                [0, 0.22 * S, 0.16 * S],
                [0, 0.24 * S, 0.42 * S],
                [0, 0.14 * S, 0.56 * S]
            ],
            [0.016 * S, 0.012 * S, 0.009 * S, 0.006 * S], 12, 6
        );
        const stalk = makeMesh('lantern_lure_stalk', stalkGeo, matCoral);
        stalk.position.set(lureBase[0], lureBase[1], lureBase[2]);
        headPivot.add(stalk);
        stalkGeo.dispose();

        const bulbPos = [lureBase[0], lureBase[1] + 0.12 * S, lureBase[2] + 0.56 * S];
        const bulb = makeMesh('lantern_lure_core', makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)), matGlow, false);
        bulb.position.set(bulbPos[0], bulbPos[1], bulbPos[2]);
        headPivot.add(bulb);

        const cageGeo = new THREE.TorusGeometry(0.060 * S, 0.008 * S, 6, 14);
        const cage = makeMesh('lantern_brass_cage', cageGeo, matBrass);
        cage.position.set(bulbPos[0], bulbPos[1], bulbPos[2]);
        cage.rotation.x = Math.PI * 0.5;
        headPivot.add(cage);
        cageGeo.dispose();
    } else {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const kPt = evalCreatureHeadPoint(headSpec, 0.28, sgn * 44, -0.016 * S);
            const kelpGeo = makeTaperedTube(
                [[0, 0, 0], [sgn * 0.055 * S, 0.048 * S, -0.14 * S], [sgn * 0.088 * S, 0.032 * S, -0.30 * S]],
                [0.022 * S, 0.018 * S, 0.006 * S], 10, 6, { profile: 'ribbon', aspect: 2.2, normalHint: [0, 1, 0] }
            );
            const kelp = makeMesh(`kelp_crest_ribbon_${tag}`, kelpGeo, matFin);
            kelp.position.set(kPt[0], kPt[1], kPt[2]);
            headPivot.add(kelp);
            kelpGeo.dispose();
        }
    }

    buildCreatureFin('sea_dragon_dorsal_fin', torsoSpec, matFin, {
        scale: S, placement: 'dorsal', zStart: L.halfL * 0.44, zEnd: -L.halfL * 0.58,
        finSpan: L.finSpan * 0.62, sweepBack: 0.26 * S, rayMat: matGlow, parent: bodyPivot
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pPt = torsoSpec.evalSurfaceAt(L.halfL * 0.34, sgn * (108 * Math.PI / 180), -0.025 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, pPt, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-32, 32], z: [-28, 28] }
        }));
        const finOffset = makeOffsetGroup(finPivot, `fin_${side}_offset`, { rot: [0, 0, sgn * -0.08] });
        buildCreatureFin(`sea_dragon_pectoral_${side}`, null, matFin, {
            scale: S, placement: `pectoral_${side}`, zStart: 0.15 * S, zEnd: -0.15 * S,
            finSpan: L.finSpan, sweepBack: 0.24 * S, rayMat: matHorn, parent: finOffset
        });

        const pelPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.40, sgn * (122 * Math.PI / 180), -0.020 * S);
        const pelPivot = mountPivotAtLocal(`pelvic_fin_${side}_pivot`, bodyPivot, pelPt, {
            role: 'pelvic_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-24, 24], z: [-20, 20] }
        });
        buildCreatureFin(`sea_dragon_pelvic_${side}`, null, matFin, {
            scale: S, placement: `pectoral_${side}`, zStart: 0.08 * S, zEnd: -0.08 * S,
            finSpan: L.finSpan * 0.44, sweepBack: 0.14 * S, rayMat: matCoral, parent: pelPivot
        });
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S, style: 'aquatic_propulsion', name: 'sea_dragon_tail',
        length: L.tailLen, rMid: 0.086 * S, rTip: 0.032 * S, boneCount: 4, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const tb of tailRes.bones) {
        registerJoint(tb, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'x'], limitsDeg: { y: [-35, 35], x: [-16, 16] } });
    }

    for (let i = 1; i <= 2; i++) {
        const b = tailRes.bones[i];
        if (b) {
            const keelGeo = makeTaperedTube(
                [[0, 0.02 * S, 0.03 * S], [0, (0.11 - i * 0.02) * S, -0.08 * S], [0, (0.06 - i * 0.01) * S, -0.18 * S]],
                [0.016 * S, 0.014 * S, 0.005 * S], 8, 6, { profile: 'ribbon', aspect: 2.0, normalHint: [0, 1, 0] }
            );
            b.add(makeMesh(`tail_dorsal_frill_${i}`, keelGeo, matFin));
            keelGeo.dispose();
        }
    }

    buildCreatureFin('sea_dragon_caudal_fluke', null, matFin, {
        scale: S, placement: 'caudal', zStart: 0.14 * S, zEnd: -0.14 * S,
        finSpan: L.finSpan * 0.80, sweepBack: 0.30 * S, embed: 0.030 * S,
        rayMat: matGlow, parent: tailRes.tipBone
    });

    addSocket('head_top', headPivot, [0, L.craniumH * 0.62, L.headLen * 0.14], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.03 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('saddle_mount', bodyPivot, [0, sMid.topY + 0.015 * S, L.halfL * 0.06], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider(bodyPivot, { name: 'col_leviathan_torso', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider(headPivot, { name: 'col_leviathan_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });
    addAutoCollider(tailRes.tailPivot, { name: 'col_leviathan_tail', type: 'capsule', axis: 'z', parentNode: tailRes.tailPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: { tailLength: Number(L.tailLen.toFixed(4)) }
    });
}