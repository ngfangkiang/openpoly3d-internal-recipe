// Asset: stegosaurus | Pack: dinosaur | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (quadruped_creature) | Hero Jurassic Armored Herbivore
export const meta = {
    id: 'stegosaurus',
    name: 'Stegosaurus',
    pack: 'dinosaur',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'dinosaur_creature'],
    sceneTags: ['dinosaur', 'stegosaurus', 'jurassic', 'herbivore', 'quadruped', 'prehistoric'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moss_amber', options: ['moss_amber', 'crimson_ridge', 'obsidian_volcanic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 2.45, min: 2.10, max: 2.85, step: 0.05 },
        hornOrCrestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Moss & Amber Stegosaurus', values: { colorway: 'moss_amber', accentColor: '', bodyLength: 2.45, hornOrCrestScale: 1.0, armorTier: 1, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Juvenile Wild Stegosaurus', values: { colorway: 'moss_amber', accentColor: '', bodyLength: 2.10, hornOrCrestScale: 0.75, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'War-Plated Alpha Stegosaurus', values: { colorway: 'crimson_ridge', accentColor: '', bodyLength: 2.85, hornOrCrestScale: 1.35, armorTier: 3, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Volcanic Night Stegosaurus', values: { colorway: 'obsidian_volcanic', accentColor: '#00E5FF', bodyLength: 2.50, hornOrCrestScale: 1.15, armorTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Expedition Saddled Stegosaurus', values: { colorway: 'crimson_ridge', accentColor: '#FF9E2C', bodyLength: 2.35, hornOrCrestScale: 1.25, armorTier: 2, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['triceratops_bull', 'tyrannosaurus_rex', 'prehistoric_fern_cluster', 'volcanic_boulder_outcrop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, blendSeamNormals,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll,
        makeConformedLimbCuff, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeBeveledExtrude, makeLatheProfile, makeCurvedPatch, makeSmoothBlob, makeRoundedBox,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moss_amber', 'crimson_ridge', 'obsidian_volcanic'], 'moss_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 2.10, 2.85, 2.45);
    const hornOrCrestScale = clamp(options.hornOrCrestScale, 0.75, 1.35, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornOrCrestScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        moss_amber: {
            hide: '#4E6B47', belly: '#C7BA96', plate: '#C46835', horn: '#E4D8BE',
            leather: '#5A3A22', brass: '#D4A24C', eye: '#F2A922', glow: '#FF9E2C'
        },
        crimson_ridge: {
            hide: '#6E4B3A', belly: '#D8C5A3', plate: '#B93B32', horn: '#EAE0CC',
            leather: '#4A2E1B', brass: '#DFB15B', eye: '#FFBF3F', glow: '#FF6B35'
        },
        obsidian_volcanic: {
            hide: '#343A42', belly: '#757D87', plate: '#8C3B2B', horn: '#CFC8BC',
            leather: '#352822', brass: '#9AA6B2', eye: '#00E5FF', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.moss_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.44 * S,
        chestRy: 0.48 * S,
        hipY: 1.06 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.28 * S,
        saddleZ: 0.24 * S,
        headLen: 0.44 * S,
        neckH: 0.20 * S,
        neckFwd: 0.62 * S,
        tailLen: 1.56 * S,
        crestScale: hornOrCrestScale,
        armorTier
    });

    const matHide = makeMat('mat_stego_hide', 'primary_surface', {
        color: pal.hide, roughness: 0.62, metalness: 0.02, microKind: 'scales', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_stego_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.56, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matPlate = makeMat('mat_stego_plate', 'secondary_trim', {
        color: pal.plate, roughness: 0.46, metalness: 0.04, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matHorn = makeMat('mat_stego_horn', 'stone_mineral', {
        color: pal.horn, roughness: 0.38, metalness: 0.04, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matLeather = makeMat('mat_stego_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_stego_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_stego_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matPlateDecal = makeCanvasDecal('mat_stego_plate_veins', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(65, 28, 16, 0.55)';
        ctx2d.lineWidth = Math.max(3, w * 0.022);
        ctx2d.lineCap = 'round';
        for (let i = 0; i < 5; i++) {
            const bx = w * (0.26 + i * 0.12);
            ctx2d.beginPath();
            ctx2d.moveTo(bx, h * 0.92);
            ctx2d.quadraticCurveTo(bx + (i - 2) * w * 0.05, h * 0.52, w * (0.22 + i * 0.14), h * 0.16);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = 'rgba(245, 224, 180, 0.28)';
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.5, h * 0.44, w * 0.18, h * 0.28, 0, 0, Math.PI * 2);
        ctx2d.fill();
    }, { size: 256, roughness: 0.50, metalness: 0.02, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moss_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stego_hide) matByName.mat_stego_hide.color.set(p.hide);
        if (matByName.mat_stego_belly) matByName.mat_stego_belly.color.set(p.belly);
        if (matByName.mat_stego_plate) matByName.mat_stego_plate.color.set(p.plate);
        if (matByName.mat_stego_horn) matByName.mat_stego_horn.color.set(p.horn);
        if (matByName.mat_stego_leather) matByName.mat_stego_leather.color.set(p.leather);
        if (matByName.mat_stego_brass) matByName.mat_stego_brass.color.set(p.brass);
        if (matByName.mat_stego_core) {
            matByName.mat_stego_core.color.set(g);
            setDayEmissive(matByName.mat_stego_core, g, 0.16);
            setNightEmissive(matByName.mat_stego_core, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-14, 14], y: [-24, 24], z: [-10, 10] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 1.06, 1.12, 0.22 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.08,
        sternalKeel: 0.10,
        bellyFlat: 0.16,
        muscleProfile: { pectoralBulge: 0.10, ribFluting: 0.06, flankTuck: 0.04, haunchFlare: 0.14 }
    });
    const torsoMesh = markNamedPart(makeMesh('stego_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 14 }), matHide));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    for (const [idx, zFrac] of [-0.58, -0.20, 0.18, 0.54].entries()) {
        const zVal = L.halfL * zFrac;
        const sl = torsoSpec.evalAtZ(zVal);
        const patchGeo = makeCurvedPatch(sl.rx * 1.18, L.len * 0.22, 0.022 * S, 1.15 / S, 0.25 / S, { segX: 6, segY: 3, oval: 0.65 });
        const scute = makeMesh(`stego_belly_scute_${idx}`, patchGeo, matBelly);
        scute.position.set(0, sl.botY + 0.012 * S, zVal);
        scute.rotation.x = Math.PI * 0.5;
        bodyPivot.add(scute);
        patchGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, scaleX: 0.72, scaleY: 1.05, scaleZ: 1.18, amp: 0.05 });
        const scap = makeMesh(`stego_scapula_${side}`, scapGeo, matHide);
        scap.position.set(sgn * (sFront.rx * 0.74), sFront.cy - sFront.ry * 0.12, L.frontZ);
        bodyPivot.add(scap);
        blendSeamNormals(scap, null, torsoMesh, null, 0.08 * S);

        const haunchGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, scaleX: 0.74, scaleY: 1.15, scaleZ: 1.24, amp: 0.05 });
        const haunch = makeMesh(`stego_haunch_${side}`, haunchGeo, matHide);
        haunch.position.set(sgn * (sRear.rx * 0.72), sRear.cy - sRear.ry * 0.04, L.rearZ);
        bodyPivot.add(haunch);
        blendSeamNormals(haunch, null, torsoMesh, null, 0.09 * S);
    }

    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: 0.18 * S,
        craniumH: 0.19 * S,
        snoutW: 0.095 * S,
        snoutH: 0.095 * S,
        snoutDrop: 0.048 * S,
        browRidge: 0.024 * S,
        orbitIndent: 0.016 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matHide, {
        scale: S,
        name: 'stego_neck',
        zNeck: L.halfL * 0.82,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.22 * S,
        rMid: 0.16 * S,
        rTip: 0.105 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3,
        limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-15, 15] }
    });

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 32], y: [-40, 40], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.18, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('stego_head', makeCreatureHeadLoft(headSpec), matHide));
    headOffset.add(headMesh);
    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matHide, primary: matHide, trim: matBelly, horn: matHorn
    }, {
        faceHost: headOffset,
        archetypeRole: 'draconic',
        irisColor: pal.eye,
        pupilShape: 'round',
        hasArticulatedJaw: true,
        fangPairs: 0,
        jawOpenRatio: 0
    });

    const beakGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, scaleX: 0.85, scaleY: 0.72, scaleZ: 1.35, amp: 0.02 });
    const beakMesh = makeMesh('stego_beak_tip', beakGeo, matHorn);
    beakMesh.position.set(0, -0.026 * S, L.headLen * 0.78);
    headOffset.add(beakMesh);
    beakGeo.dispose();

    if (armorTier >= 3) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, { tStart: 0.08, tEnd: 0.76, clearance: 0.012 * S, thickness: 0.016 * S, spanAngleDeg: 72, crestHeight: 0.022 * S });
        headOffset.add(makeMesh('stego_head_chamfron', chamfronGeo, matBrass));
        const browGemGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.024 * S, 0.010 * S, 1, 2.4);
        const browGem = makeMesh('stego_brow_gem', browGemGeo, matCore);
        browGem.position.set(0, 0.118 * S, L.headLen * 0.24);
        headOffset.add(browGem);
        browGemGeo.dispose();
    }

    const buildPlateGeo = (w, h, thick, notched) => {
        const pts = notched
            ? [
                [-w * 0.34, 0], [w * 0.34, 0], [w * 0.46, h * 0.42],
                [w * 0.12, h * 0.94], [-w * 0.04, h * 0.76], [-w * 0.24, h * 0.82], [-w * 0.46, h * 0.42]
            ]
            : [
                [-w * 0.34, 0], [w * 0.34, 0], [w * 0.48, h * 0.42],
                [w * 0.06, h], [-w * 0.24, h * 0.88], [-w * 0.48, h * 0.44]
            ];
        return makeBeveledExtrude(pts, thick, Math.min(thick * 0.36, 0.014 * S), {
            axis: 'x', cornerRadius: 0.014 * S, cornerSegments: 2, bevelSegments: 2, smoothBevel: true
        });
    };

    const neckPlateConfigs = [
        { u: 0.28, sgn: 1, w: 0.18 * S * L.crestScale, h: 0.24 * S * L.crestScale },
        { u: 0.66, sgn: -1, w: 0.15 * S * L.crestScale, h: 0.19 * S * L.crestScale }
    ];
    for (const [idx, cfg] of neckPlateConfigs.entries()) {
        const info = neckRes.evalNeckAt(cfg.u, -0.022 * S);
        const pGeo = buildPlateGeo(cfg.w, cfg.h, 0.036 * S, false);
        const plate = makeMesh(`stego_neck_plate_${idx}`, pGeo, matPlate);
        plate.position.set(info.localPos[0] + cfg.sgn * 0.042 * S, info.localPos[1], info.localPos[2]);
        plate.rotation.set(0.14, cfg.sgn * 0.06, -cfg.sgn * 0.16);
        info.bone.add(plate);
        pGeo.dispose();
    }

    if (armorTier >= 1) {
        for (const [idx, u] of [0.22, 0.48, 0.74].entries()) {
            const info = neckRes.evalNeckSurfaceAt(u, Math.PI, -0.008 * S);
            const ossGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.15, amp: 0.04 });
            const oss = makeMesh(`stego_throat_ossicle_${idx}`, ossGeo, matHorn);
            oss.position.set(...info.localPos);
            oss.rotation.x = info.rotX;
            info.bone.add(oss);
            ossGeo.dispose();
        }
    }

    const torsoPlateSpecs = [
        { z: L.halfL * 0.60, sgn: 1, w: 0.28, h: 0.38, notched: false },
        { z: L.halfL * 0.42, sgn: -1, w: 0.34, h: 0.46, notched: false },
        { z: -0.02 * S, sgn: 1, w: 0.44, h: 0.62, notched: false, heroDecal: true },
        { z: -L.halfL * 0.22, sgn: -1, w: 0.46, h: 0.66, notched: armorTier >= 1 },
        { z: -L.halfL * 0.42, sgn: 1, w: 0.42, h: 0.58, notched: false },
        { z: -L.halfL * 0.62, sgn: -1, w: 0.36, h: 0.48, notched: false },
        { z: -L.halfL * 0.80, sgn: 1, w: 0.28, h: 0.36, notched: false }
    ];
    for (const [idx, ps] of torsoPlateSpecs.entries()) {
        if (Math.abs(ps.z - L.saddleZ) <= 0.15 * S) continue;
        const pw = ps.w * S * L.crestScale;
        const ph = ps.h * S * L.crestScale;
        const thick = 0.048 * S;
        const pGeo = buildPlateGeo(pw, ph, thick, ps.notched);
        const plate = markNamedPart(makeMesh(`stego_dorsal_plate_${idx}`, pGeo, matPlate));
        const surfPt = torsoSpec.evalSurfaceAt(ps.z, ps.sgn * 0.22, -0.042 * S);
        plate.position.set(surfPt[0], surfPt[1], surfPt[2]);
        plate.rotation.set((rand() - 0.5) * 0.05, ps.sgn * 0.05, -ps.sgn * 0.13);
        bodyPivot.add(plate);
        if (ps.heroDecal) {
            mountSurfaceDecal('stego_hero_plate_veins', plate, matPlateDecal, [pw * 0.76, ph * 0.76], {
                face: '+x', surfaceOffset: 0.0045, offsetUV: [0, 0.04 * S], conformToSurface: 'auto'
            });
        }
        if (armorTier >= 3 && idx >= 2 && idx <= 5) {
            const clampGeo = makeRoundedBox(thick + 0.022 * S, 0.055 * S, pw * 0.54, 0.012 * S, 1, 2.3);
            const brk = makeMesh(`stego_plate_clamp_${idx}`, clampGeo, matBrass);
            brk.position.set(0, 0.065 * S, 0);
            plate.add(brk);
            clampGeo.dispose();
        }
        pGeo.dispose();
    }

    for (const [idx, st] of [
        { z: L.halfL * 0.32, ang: 1.18, sgn: 1 },
        { z: -L.halfL * 0.14, ang: 1.24, sgn: 1 },
        { z: -L.halfL * 0.52, ang: 1.15, sgn: 1 },
        { z: L.halfL * 0.28, ang: 1.20, sgn: -1 },
        { z: -L.halfL * 0.18, ang: 1.22, sgn: -1 },
        { z: -L.halfL * 0.55, ang: 1.16, sgn: -1 }
    ].entries()) {
        const rStud = (0.042 + (idx % 2) * 0.012) * S;
        const studGeo = makeSmoothBlob(rStud, { wSeg: 8, hSeg: 6, scaleX: 0.75, scaleY: 0.85, scaleZ: 1.25, amp: 0.05 });
        const stud = makeMesh(`stego_flank_osteoderm_${idx}`, studGeo, matHorn);
        const f = torsoSpec.evalSurfaceFrameAt(st.z, st.sgn * st.ang, -0.012 * S);
        stud.position.set(...f.pos);
        stud.rotation.set(...f.rotLongitudinal);
        bodyPivot.add(stud);
        studGeo.dispose();
    }

    const deg = Math.PI / 180;
    let frontLegLen = 0;
    let rearLegLen = 0;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -16;
        const lowerX = isFront ? -14 : 34;
        const ankleX = isFront ? -4 : -18;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.08 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const rLegTop = (isFront ? 0.155 : 0.185) * S;
            const rLegJoint = (isFront ? 0.112 : 0.128) * S;
            const rLegEnd = (isFront ? 0.095 : 0.108) * S;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matHide, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: rLegTop,
                rJoint: rLegJoint,
                rEnd: rLegEnd,
                chubbyFlare: 0.20,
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

            const foot = makeSculptedPawOrHoof(`foot_${prefix}${side}`, 'dino_three_toe', {
                primary: matHide, claw: matHorn, pad: matBelly
            }, { scale: (isFront ? 1.05 : 1.18) * S });
            foot.position.set(...leg.footLocalPos);
            foot.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(foot);

            if (armorTier >= 3) {
                const cuffGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.72,
                    clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S, radialSeg: 10
                });
                const cuff = makeMesh(`leg_armor_${prefix}${side}`, cuffGeo, matBrass);
                leg.lowerAttachFrame.add(cuff);
            }
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matHide, {
        scale: S,
        style: 'terrestrial',
        name: 'stego_tail',
        length: L.tailLen,
        droopY: -0.18 * S,
        rBase: 0.24 * S,
        rMid: 0.13 * S,
        rTip: 0.045 * S,
        boneCount: 3,
        bonePrefix: 'tail',
        limitsDeg: { x: [-22, 22], y: [-40, 40] }
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-22, 22], y: [-40, 40] } });
    }

    const tailPlateSpecs = [
        { boneIdx: 0, zOff: -0.14 * S, sgn: -1, w: 0.22 * S * L.crestScale, h: 0.28 * S * L.crestScale },
        { boneIdx: 1, zOff: -0.10 * S, sgn: 1, w: 0.16 * S * L.crestScale, h: 0.20 * S * L.crestScale }
    ];
    for (const [idx, tp] of tailPlateSpecs.entries()) {
        const pGeo = buildPlateGeo(tp.w, tp.h, 0.036 * S, false);
        const plate = makeMesh(`stego_tail_plate_${idx}`, pGeo, matPlate);
        plate.position.set(tp.sgn * 0.035 * S, 0.07 * S, tp.zOff);
        plate.rotation.set(-0.08, tp.sgn * 0.04, -tp.sgn * 0.14);
        tailRes.bones[tp.boneIdx].add(plate);
        pGeo.dispose();
    }

    const rSpikeBase = 0.042 * S * L.crestScale;
    const spikeLenFront = 0.44 * S * L.crestScale;
    const spikeLenRear = 0.36 * S * L.crestScale;
    const makeSpikeGeo = (len, rBase) => makeLatheProfile([
        [0, 0], [rBase, 0], [rBase * 0.82, len * 0.28], [rBase * 0.46, len * 0.66], [rBase * 0.14, len * 0.90], [0, len]
    ], 10);
    const spikeGeoFront = makeSpikeGeo(spikeLenFront, rSpikeBase);
    const spikeGeoRear = makeSpikeGeo(spikeLenRear, rSpikeBase * 0.86);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sp1 = markNamedPart(makeMesh(`stego_thagomizer_front_${side}`, spikeGeoFront, matHorn));
        sp1.position.set(sgn * 0.038 * S, 0.015 * S, -0.02 * S);
        sp1.rotation.set(-0.26, 0, -sgn * 1.02);
        tailRes.bones[2].add(sp1);

        const sp2 = markNamedPart(makeMesh(`stego_thagomizer_rear_${side}`, spikeGeoRear, matHorn));
        sp2.position.set(sgn * 0.028 * S, 0.010 * S, -0.18 * S);
        sp2.rotation.set(-0.42, 0, -sgn * 1.12);
        tailRes.bones[2].add(sp2);
    }
    spikeGeoFront.dispose();
    spikeGeoRear.dispose();

    if (armorTier >= 2) {
        const saddleGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.14 * S, L.saddleZ + 0.14 * S, {
            thickness: 0.026 * S, clearance: 0.010 * S, spanAngleDeg: 108
        });
        bodyPivot.add(markNamedPart(makeMesh('stego_saddle_pad', saddleGeo, matLeather)));

        buildSaddleBedroll('stego_bedroll_r', torsoSpec, {
            cloth: matBelly, strap: matLeather, buckle: matBrass
        }, {
            scale: S, zCenter: L.saddleZ - 0.28 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        const lampGeo = makeRoundedBox(0.062 * S, 0.082 * S, 0.062 * S, 0.014 * S, 1, 2.3);
        const lamp = makeMesh('stego_harness_lantern_l', lampGeo, matCore);
        const lampFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ + 0.06 * S, 1.02, 0.024 * S);
        lamp.position.set(...lampFrame.pos);
        lamp.rotation.set(...lampFrame.rotLongitudinal);
        bodyPivot.add(lamp);
        lampGeo.dispose();
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, armorTier >= 2 ? 0.044 * S : 0.024 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        addSocket(`saddlebag_${side}`, bodyPivot, [sgn * (sMid.rx + 0.03 * S), sMid.cy + 0.04 * S, L.saddleZ - 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }
    addSocket('head_top', headOffset, [0, 0.12 * S, 0.05 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthHost = (faceRes && faceRes.jawHost) ? faceRes.jawHost : headOffset;
    const mouthPos = (faceRes && faceRes.jawMouthAnchorLocal) ? faceRes.jawMouthAnchorLocal : [0, -0.04 * S, L.headLen * 0.78];
    addSocket('mouth_fx', mouthHost, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_stego_torso', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_stego_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });
    addAutoCollider(tailRes.mesh, { name: 'col_stego_tail', type: 'capsule', parentNode: tailRes.bones[1], layer: 'creature', axis: 'z' });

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
            tailLength: Number(L.tailLen.toFixed(4)),
            plateMaxHeight: Number((0.66 * S * L.crestScale).toFixed(4))
        }
    });
}