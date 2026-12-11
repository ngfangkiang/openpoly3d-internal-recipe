// Asset: cloud_hopper_alpaca_mount | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Cloud-Hopper Alpaca mount with tall woolly neck, upright ears, digitigrade hooves,
// conformed woven Andean saddle & tapestry decal, swinging brass stirrups, asymmetric flank satchel & rolled bedroll.

export const meta = {
    id: 'cloud_hopper_alpaca_mount',
    name: 'Cloud-Hopper Alpaca with Woven Saddle',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.08, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['mount', 'alpaca', 'cloud', 'woven_saddle', 'fantasy', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cloud_cream', options: ['cloud_cream', 'sunset_caramel', 'starlight_indigo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fleeceVolume: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        gearTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cloud Cream Rider', values: { colorway: 'cloud_cream', accentColor: '', fleeceVolume: 1.0, gearTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Meadow Alpaca', values: { colorway: 'cloud_cream', accentColor: '', fleeceVolume: 0.85, gearTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Summit Caravan', values: { colorway: 'sunset_caramel', accentColor: '', fleeceVolume: 1.2, gearTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Starlight Sky-Hopper', values: { colorway: 'starlight_indigo', accentColor: '#00E5FF', fleeceVolume: 1.05, gearTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Caramel Trail Saddle', values: { colorway: 'sunset_caramel', accentColor: '#FF9E2C', fleeceVolume: 0.95, gearTier: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['sky_shepherd_rider', 'woven_cloud_saddlebag', 'highland_bell_staff', 'mountain_tethering_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeRoundedBox, makeSmoothBlob, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cloud_cream', 'sunset_caramel', 'starlight_indigo'], 'cloud_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fleeceVolume = clamp(options.fleeceVolume, 0.85, 1.2, 1.0);
    const gearTier = clampInt(options.gearTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, fleeceVolume, gearTier, nightMode, scale: S });

    const PALETTES = {
        cloud_cream: {
            fleece: '#F6EFE4', belly: '#FFF9F0', face: '#E6D2BC', hoof: '#3A322D',
            woven: '#C93B4B', wovenAlt: '#2F6FD6', wovenTrim: '#F2C14E',
            leather: '#6A4125', wood: '#9C6B3F', brass: '#D4A24C', tassel: '#E85D75',
            glow: '#FF9E2C', earInner: '#F2B8B5'
        },
        sunset_caramel: {
            fleece: '#D9A06B', belly: '#F4DFC4', face: '#B97B4A', hoof: '#332821',
            woven: '#2E7D6B', wovenAlt: '#C93B4B', wovenTrim: '#F6C667',
            leather: '#54331C', wood: '#7D4E2B', brass: '#DCAA4B', tassel: '#F26B3A',
            glow: '#FF9E2C', earInner: '#E5A398'
        },
        starlight_indigo: {
            fleece: '#C9D6EA', belly: '#EBF2FA', face: '#95A7C4', hoof: '#262B36',
            woven: '#3B4DA8', wovenAlt: '#8B3FA0', wovenTrim: '#6CE5E8',
            leather: '#3E2E42', wood: '#5A4A63', brass: '#C7D3E3', tassel: '#4ADBC8',
            glow: '#00E5FF', earInner: '#C6A8C9'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cloud_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        fleeceVolume,
        gearTier,
        len: 1.36 * S,
        halfL: 0.68 * S,
        chestRx: 0.30 * S * (0.90 + 0.10 * fleeceVolume),
        chestRy: 0.33 * S * (0.90 + 0.10 * fleeceVolume),
        hipY: 0.86 * S,
        frontZ: 0.42 * S,
        rearZ: -0.40 * S,
        saddleZ: 0.01 * S,
        neckH: 0.66 * S,
        neckFwd: 0.24 * S,
        headLen: 0.40 * S,
        headPitch: 0.56,
        stirrupDrop: 0.34 * S
    });

    const matFleece = makeMat('mat_alpaca_fleece', 'primary_surface', {
        color: pal.fleece, roughness: 0.89, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_alpaca_belly', 'primary_surface', {
        color: pal.belly, roughness: 0.87, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matFace = makeMat('mat_alpaca_face', 'organic_skin', {
        color: pal.face, roughness: 0.48, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matEarInner = makeMat('mat_alpaca_ear_inner', 'organic_skin', {
        color: pal.earInner, roughness: 0.54, metalness: 0.01
    });
    const matHoof = makeMat('mat_alpaca_hoof', 'secondary_trim', {
        color: pal.hoof, roughness: 0.44, metalness: 0.04, microKind: 'horn_bone'
    });
    const matWoven = makeMat('mat_alpaca_woven', 'cloth_accent', {
        color: pal.woven, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket'
    });
    const matWovenAlt = makeMat('mat_alpaca_woven_alt', 'cloth_accent', {
        color: pal.wovenAlt, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket'
    });
    const matTassel = makeMat('mat_alpaca_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.86, metalness: 0.0
    });
    const matLeather = makeMat('mat_alpaca_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matWood = makeMat('mat_alpaca_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matBrass = makeMat('mat_alpaca_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_alpaca_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matTapestryDecal = makeCanvasDecal('mat_alpaca_tapestry_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.woven;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.wovenAlt;
        ctx.fillRect(0, h * 0.12, w, h * 0.14);
        ctx.fillRect(0, h * 0.74, w, h * 0.14);
        ctx.strokeStyle = pal.wovenTrim;
        ctx.lineWidth = Math.max(4, h * 0.032);
        ctx.beginPath();
        for (let i = 0; i <= 8; i++) {
            const x = (i / 8) * w;
            const y = i % 2 === 0 ? h * 0.19 : h * 0.12;
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.beginPath();
        for (let i = 0; i <= 8; i++) {
            const x = (i / 8) * w;
            const y = i % 2 === 0 ? h * 0.81 : h * 0.88;
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        const cols = 4;
        const step = w / cols;
        for (let i = 0; i < cols; i++) {
            const cx = (i + 0.5) * step;
            const cy = h * 0.5;
            const rx = step * 0.34;
            const ry = h * 0.18;
            ctx.fillStyle = pal.wovenTrim;
            ctx.beginPath();
            ctx.moveTo(cx, cy - ry);
            ctx.lineTo(cx + rx, cy);
            ctx.lineTo(cx, cy + ry);
            ctx.lineTo(cx - rx, cy);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = pal.wovenAlt;
            ctx.beginPath();
            ctx.moveTo(cx, cy - ry * 0.52);
            ctx.lineTo(cx + rx * 0.52, cy);
            ctx.lineTo(cx, cy + ry * 0.52);
            ctx.lineTo(cx - rx * 0.52, cy);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = pal.belly;
            ctx.beginPath();
            ctx.arc(cx, cy, ry * 0.22, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { width: 512, height: 256, roughness: 0.82, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cloud_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_alpaca_fleece) matByName.mat_alpaca_fleece.color.set(p.fleece);
        if (matByName.mat_alpaca_belly) matByName.mat_alpaca_belly.color.set(p.belly);
        if (matByName.mat_alpaca_face) matByName.mat_alpaca_face.color.set(p.face);
        if (matByName.mat_alpaca_ear_inner) matByName.mat_alpaca_ear_inner.color.set(p.earInner);
        if (matByName.mat_alpaca_hoof) matByName.mat_alpaca_hoof.color.set(p.hoof);
        if (matByName.mat_alpaca_woven) matByName.mat_alpaca_woven.color.set(p.woven);
        if (matByName.mat_alpaca_woven_alt) matByName.mat_alpaca_woven_alt.color.set(p.wovenAlt);
        if (matByName.mat_alpaca_tassel) matByName.mat_alpaca_tassel.color.set(p.tassel);
        if (matByName.mat_alpaca_leather) matByName.mat_alpaca_leather.color.set(p.leather);
        if (matByName.mat_alpaca_wood) matByName.mat_alpaca_wood.color.set(p.wood);
        if (matByName.mat_alpaca_brass) matByName.mat_alpaca_brass.color.set(p.brass);
        if (matByName.mat_alpaca_glow) {
            matByName.mat_alpaca_glow.color.set(g);
            setDayEmissive(matByName.mat_alpaca_glow, g, 0.24);
            setNightEmissive(matByName.mat_alpaca_glow, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.92, 0.96, 0.03 * S, {
        proportionMode: 'chibi_steed', dorsalRidge: 0.03, sternalKeel: 0.10, bellyFlat: 0.08
    });
    const torsoMesh = markNamedPart(makeMesh('alpaca_torso', torsoSpec.makeTorsoGeo(), matFleece));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Ventral warm cream fleece patch (3-zone countershading)
    const bellyPatchGeo = makeCurvedPatch(sMid.rx * 1.15, L.len * 0.56, 0.018 * S, 1.25 / S, 0.35 / S, { segX: 6, segY: 3, oval: 0.82 });
    const bellyPatch = makeMesh('alpaca_belly_fleece', bellyPatchGeo, matBelly);
    bellyPatch.position.set(0, sMid.botY + 0.012 * S, 0.02 * S);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bodyPivot.add(bellyPatch);
    bellyPatchGeo.dispose();

    // Plush cloud-fleece puffs on brisket & haunches (strictly clear of rider seat |z - L.saddleZ| <= 0.14 * S)
    const puffSpecs = [
        { name: 'fleece_brisket_c', z: L.halfL * 0.78, ang: Math.PI, r: 0.145 * S * fleeceVolume, sx: 1.25, sy: 0.95, sz: 1.05, mat: matBelly },
        { name: 'fleece_shoulder_l', z: L.frontZ + 0.04 * S, ang: Math.PI * 0.42, r: 0.135 * S * fleeceVolume, sx: 0.92, sy: 1.08, sz: 1.15, mat: matFleece },
        { name: 'fleece_shoulder_r', z: L.frontZ + 0.04 * S, ang: -Math.PI * 0.42, r: 0.135 * S * fleeceVolume, sx: 0.92, sy: 1.08, sz: 1.15, mat: matFleece },
        { name: 'fleece_haunch_l', z: L.rearZ - 0.03 * S, ang: Math.PI * 0.44, r: 0.142 * S * fleeceVolume, sx: 0.92, sy: 1.06, sz: 1.16, mat: matFleece },
        { name: 'fleece_haunch_r', z: L.rearZ - 0.03 * S, ang: -Math.PI * 0.44, r: 0.142 * S * fleeceVolume, sx: 0.92, sy: 1.06, sz: 1.16, mat: matFleece },
        { name: 'fleece_croup_puff', z: -L.halfL * 0.68, ang: 0, r: 0.125 * S * fleeceVolume, sx: 1.22, sy: 0.82, sz: 1.08, mat: matFleece }
    ];
    for (let i = 0; i < puffSpecs.length; i++) {
        const pf = puffSpecs[i];
        const pSurf = torsoSpec.evalSurfaceAt(pf.z, pf.ang, -pf.r * 0.28);
        const pGeo = makeSmoothBlob(pf.r, { wSeg: 10, hSeg: 8, amp: 0.11, freq: 2.6, scaleX: pf.sx, scaleY: pf.sy, scaleZ: pf.sz, seed: 31 + i * 17 });
        const pMesh = makeMesh(pf.name, pGeo, pf.mat);
        pMesh.position.set(pSurf[0], pSurf[1], pSurf[2]);
        bodyPivot.add(pMesh);
        pGeo.dispose();
    }

    // Tall woolly alpaca neck + head
    const headSpec = {
        headProfile: 'equine_horse',
        headLen: L.headLen,
        craniumW: 0.21 * S,
        craniumH: 0.22 * S,
        snoutW: 0.105 * S,
        snoutH: 0.108 * S,
        snoutDrop: 0.022 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matFleece, {
        scale: S,
        name: 'alpaca_neck',
        zNeck: L.halfL * 0.80,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.155 * S * (0.92 + 0.08 * fleeceVolume),
        rMid: 0.122 * S * (0.92 + 0.08 * fleeceVolume),
        rTip: 0.094 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    // Neck fleece cloud tufts along ventral throat & dorsal nape (via evalNeckSurfaceAt & evalNeckAt)
    const neckTuftUs = [0.22, 0.50, 0.74];
    for (let i = 0; i < neckTuftUs.length; i++) {
        const u = neckTuftUs[i];
        const vInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, -0.014 * S);
        const rThroat = (0.078 - i * 0.012) * S * fleeceVolume;
        const tGeo = makeSmoothBlob(rThroat, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.8, scaleX: 1.12, scaleY: 0.94, scaleZ: 0.92, seed: 71 + i * 13 });
        const tMesh = makeMesh(`neck_throat_puff_${i}`, tGeo, matBelly);
        tMesh.position.set(vInfo.localPos[0], vInfo.localPos[1], vInfo.localPos[2]);
        tMesh.rotation.x = vInfo.rotX;
        vInfo.bone.add(tMesh);
        tGeo.dispose();

        const dInfo = neckRes.evalNeckAt(u, -0.012 * S);
        const rNape = (0.072 - i * 0.010) * S * fleeceVolume;
        const nGeo = makeSmoothBlob(rNape, { wSeg: 8, hSeg: 6, amp: 0.13, freq: 3.0, scaleX: 1.05, scaleY: 0.96, scaleZ: 1.02, seed: 97 + i * 19 });
        const nMesh = makeMesh(`neck_nape_puff_${i}`, nGeo, matFleece);
        nMesh.position.set(dInfo.localPos[0], dInfo.localPos[1], dInfo.localPos[2]);
        dInfo.bone.add(nMesh);
        nGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-45, 45], z: [-20, 20] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [L.headPitch, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('alpaca_head', makeCreatureHeadLoft(headSpec), matFace));
    headOffset.add(headMesh);

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matFace, trim: matHoof
    }, {
        faceHost: headOffset,
        archetypeRole: 'equine_horse',
        pupilShape: 'horizontal',
        hasArticulatedJaw: false
    });

    // Fluffy cloud-alpaca crown topknot & cheek wool puffs (positioned safely via evalCreatureHeadPoint)
    const crownTufts = [
        { name: 'head_wool_crown_c', u: 0.24, th: 0, off: 0.018 * S, r: 0.082 * S * fleeceVolume, sx: 1.15, sy: 0.86, sz: 1.12 },
        { name: 'head_wool_bang_l', u: 0.36, th: 24, off: 0.012 * S, r: 0.056 * S * fleeceVolume, sx: 1.04, sy: 0.82, sz: 1.04 },
        { name: 'head_wool_bang_r', u: 0.36, th: -24, off: 0.012 * S, r: 0.056 * S * fleeceVolume, sx: 1.04, sy: 0.82, sz: 1.04 },
        { name: 'head_wool_cheek_l', u: 0.26, th: 96, off: -0.010 * S, r: 0.064 * S * fleeceVolume, sx: 0.78, sy: 0.92, sz: 1.10 },
        { name: 'head_wool_cheek_r', u: 0.26, th: -96, off: -0.010 * S, r: 0.064 * S * fleeceVolume, sx: 0.78, sy: 0.92, sz: 1.10 }
    ];
    for (let i = 0; i < crownTufts.length; i++) {
        const ct = crownTufts[i];
        const pt = evalCreatureHeadPoint(headSpec, ct.u, ct.th, ct.off);
        const gTuft = makeSmoothBlob(ct.r, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.1, scaleX: ct.sx, scaleY: ct.sy, scaleZ: ct.sz, seed: 141 + i * 23 });
        const mTuft = makeMesh(ct.name, gTuft, matFleece);
        mTuft.position.set(pt[0], pt[1], pt[2]);
        headOffset.add(mTuft);
        gTuft.dispose();
    }

    // Tall upright banana-shaped alpaca ears (counter-pitched by -L.headPitch * 0.78 inside earOffset)
    const earOuterGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0.010 * S], [0.036 * S, 0.055 * S],
        [0.032 * S, 0.125 * S], [0.018 * S, 0.185 * S], [0, 0.215 * S]
    ], 10, [1.0, 1.0, 0.56]);
    const earInnerGeo = makeLatheProfile([
        [0, 0.018 * S], [0.018 * S, 0.045 * S], [0.020 * S, 0.118 * S],
        [0.010 * S, 0.168 * S], [0, 0.184 * S]
    ], 8, [0.92, 1.0, 0.34]);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earRoot = evalCreatureHeadPoint(headSpec, 0.16, sgn * 48, -0.012 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earRoot, {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 20], z: [-22, 22] }
        }));
        const earOffset = makeOffsetGroup(earPivot, `ear_${side}_offset`, {
            rot: [-L.headPitch * 0.78, sgn * 0.18, sgn * 0.18],
            pos: [0, 0, 0]
        });
        earOffset.add(makeMesh(`alpaca_ear_outer_${side}`, earOuterGeo, matFleece));
        const earIn = makeMesh(`alpaca_ear_inner_${side}`, earInnerGeo, matEarInner);
        earIn.position.set(0, 0, 0.012 * S);
        earOffset.add(earIn);
        if (gearTier >= 2) {
            const earTasselGeo = makeLatheProfile([
                [0, 0], [0.014 * S, -0.012 * S], [0.019 * S, -0.042 * S], [0.011 * S, -0.062 * S], [0, -0.066 * S]
            ], 8);
            const earTassel = makeMesh(`alpaca_ear_tassel_${side}`, earTasselGeo, side === 'l' ? matTassel : matWovenAlt);
            earTassel.position.set(sgn * 0.020 * S, 0.072 * S, 0.008 * S);
            earTassel.rotation.z = sgn * 0.25;
            earOffset.add(earTassel);
            earTasselGeo.dispose();
        }
    }
    earOuterGeo.dispose();
    earInnerGeo.dispose();

    // Forehead wind-charm gem + optional woven halter & browband (gearTier >= 2)
    const browClear = gearTier >= 2 ? 0.030 * S : 0.014 * S;
    const browPt = evalCreatureHeadPoint(headSpec, 0.42, 0, browClear);
    const browBezelGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0.004 * S], [0.024 * S, 0.014 * S], [0, 0.016 * S]
    ], 10);
    const browBezel = makeMesh('alpaca_brow_bezel', browBezelGeo, matBrass);
    browBezel.position.set(browPt[0], browPt[1], browPt[2]);
    browBezel.rotation.x = Math.PI * 0.34;
    headOffset.add(browBezel);
    browBezelGeo.dispose();

    const browGemGeo = makeSmoothBlob(0.017 * S, { wSeg: 8, hSeg: 6, amp: 0.04, freq: 2.0, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.18, seed: 19 });
    const browGem = makeMesh('alpaca_brow_gem', browGemGeo, matGlow);
    browGem.position.set(browPt[0], browPt[1] + 0.008 * S, browPt[2] + 0.008 * S);
    browGem.rotation.x = Math.PI * 0.34;
    headOffset.add(browGem);
    browGemGeo.dispose();

    if (gearTier >= 2) {
        const browBandGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.34, tEnd: 0.50, clearance: 0.012 * S, thickness: 0.009 * S, spanAngleDeg: 72
        });
        headOffset.add(markNamedPart(makeMesh('alpaca_woven_browband', browBandGeo, matWoven)));
        browBandGeo.dispose();

        const noseBandGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.70, tEnd: 0.82, clearance: 0.011 * S, thickness: 0.008 * S, spanAngleDeg: 74
        });
        headOffset.add(makeMesh('alpaca_halter_noseband', noseBandGeo, matLeather));
        noseBandGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const pCheekA = evalCreatureHeadPoint(headSpec, 0.38, sgn * 62, 0.010 * S);
            const pCheekB = evalCreatureHeadPoint(headSpec, 0.76, sgn * 66, 0.010 * S);
            makeStrutBetween(`halter_cheek_strap_${side}`, pCheekA, pCheekB, 0.008 * S, matLeather, { embed: 0.010 * S, radialSeg: 6, parent: headOffset });
            const ringGeo = makeLatheProfile([
                [0, -0.007 * S], [0.018 * S, -0.007 * S], [0.020 * S, 0], [0.018 * S, 0.007 * S], [0, 0.007 * S]
            ], 10);
            const ring = makeMesh(`bridle_ring_${side}`, ringGeo, matBrass);
            ring.position.set(pCheekB[0] + sgn * 0.008 * S, pCheekB[1] - 0.010 * S, pCheekB[2]);
            ring.rotation.z = Math.PI * 0.5;
            headOffset.add(ring);
            ringGeo.dispose();
        }
    }

    // 4 Digitigrade Quadruped Legs (+X Rotation Sign Law + flat hoof planting)
    const deg = Math.PI / 180;
    const legLengths = { f: 0, r: 0 };
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 38;
        const ankleX = isFront ? -6 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.058 * S) / Math.max(0.6, cosSum);
        legLengths[prefix] = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matFleece, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: 0.112 * S * (0.94 + 0.06 * fleeceVolume),
                rJoint: 0.068 * S,
                rEnd: 0.052 * S,
                profile: 'anatomical_leg',
                isLeg: true,
                chubbyFlare: 0.20,
                origin: [sgn * (sLeg.rx * 0.70), originY, zPos],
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

            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', { primary: matFace, claw: matHoof }, { scale: S * 0.94 });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);

            // Cloud-hopper ankle wool puff above each hoof
            const rFetlock = 0.068 * S * fleeceVolume;
            const fGeo = makeSmoothBlob(rFetlock, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.0, scaleX: 1.08, scaleY: 0.72, scaleZ: 1.12, seed: 211 + (isFront ? 0 : 10) + (side === 'l' ? 1 : 2) });
            const fPuff = makeMesh(`ankle_cloud_puff_${prefix}${side}`, fGeo, matBelly);
            fPuff.position.set(leg.footLocalPos[0], leg.footLocalPos[1] + 0.055 * S, leg.footLocalPos[2] - 0.006 * S);
            leg.ankleBone.add(fPuff);
            fGeo.dispose();

            if (gearTier >= 3) {
                const bandGeo = makeLatheProfile([
                    [0, -0.012 * S], [0.066 * S, -0.012 * S], [0.072 * S, 0], [0.066 * S, 0.012 * S], [0, 0.012 * S]
                ], 10);
                const band = makeMesh(`ankle_wind_band_${prefix}${side}`, bandGeo, matBrass);
                band.position.set(leg.footLocalPos[0], leg.footLocalPos[1] + 0.095 * S, leg.footLocalPos[2]);
                leg.ankleBone.add(band);
                bandGeo.dispose();
            }
        }
    }

    // Fluffy cloud-puff alpaca tail
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matFleece, {
        scale: S,
        style: 'terrestrial',
        name: 'alpaca_tail',
        points: [[0, 0, 0], [0, -0.05 * S, -0.14 * S], [0, -0.13 * S, -0.24 * S]],
        radii: [0.065 * S * fleeceVolume, 0.090 * S * fleeceVolume, 0.056 * S * fleeceVolume],
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-35, 35] } });
    }
    const tailTipGeo = makeSmoothBlob(0.088 * S * fleeceVolume, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 3.0, scaleX: 1.08, scaleY: 0.96, scaleZ: 1.15, seed: 307 });
    const tailTip = makeMesh('alpaca_tail_cloud_puff', tailTipGeo, matBelly);
    tailTip.position.set(0, 0, 0);
    tailRes.tipBone.add(tailTip);
    tailTipGeo.dispose();

    // Woven Andean Saddle, Tapestry Skirts, Pommel/Cantle, Girth & Asymmetric Flank Gear (gearTier >= 1)
    if (gearTier >= 1) {
        const blanketGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.30 * S, L.saddleZ + 0.28 * S, {
            thickness: 0.018 * S, clearance: 0.008 * S, spanAngleDeg: 124
        });
        const blanketMesh = markNamedPart(makeMesh('alpaca_woven_blanket', blanketGeo, matWoven));
        bodyPivot.add(blanketMesh);
        blanketGeo.dispose();

        // Conformed leather saddle seat stepped cleanly above woven blanket (clear seat zone |z - L.saddleZ| <= 0.14 * S)
        const saddleGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.19 * S, L.saddleZ + 0.19 * S, {
            thickness: 0.022 * S, clearance: 0.028 * S, spanAngleDeg: 78
        });
        bodyPivot.add(markNamedPart(makeMesh('alpaca_leather_saddle', saddleGeo, matLeather)));
        saddleGeo.dispose();

        // Curved wooden & brass pommel (front) and cantle (rear), strictly outside |z - L.saddleZ| <= 0.14 * S
        const pommelZ = L.saddleZ + 0.185 * S;
        const cantleZ = L.saddleZ - 0.185 * S;
        const pPommel = torsoSpec.evalSurfaceAt(pommelZ, 0, 0.044 * S);
        const pCantle = torsoSpec.evalSurfaceAt(cantleZ, 0, 0.044 * S);

        const pommelArchPts = [];
        for (let i = 0; i <= 8; i++) {
            const ang = (-0.52 + (i / 8) * 1.04);
            const sp = torsoSpec.evalSurfaceAt(pommelZ, ang, 0.056 * S + Math.cos(ang * 2.4) * 0.048 * S);
            pommelArchPts.push(sp);
        }
        const pommelGeo = makeTaperedTube(pommelArchPts, 0.028 * S, 10, 8);
        bodyPivot.add(markNamedPart(makeMesh('saddle_pommel_arch', pommelGeo, matWood)));
        pommelGeo.dispose();

        const pommelKnobGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0.008 * S], [0.018 * S, 0.036 * S], [0.034 * S, 0.066 * S], [0.028 * S, 0.088 * S], [0, 0.096 * S]
        ], 10);
        const pommelKnob = makeMesh('saddle_pommel_finial', pommelKnobGeo, gearTier >= 3 ? matBrass : matWood);
        pommelKnob.position.set(pPommel[0], pPommel[1] + 0.040 * S, pPommel[2] + 0.012 * S);
        pommelKnob.rotation.x = 0.24;
        bodyPivot.add(pommelKnob);
        pommelKnobGeo.dispose();

        const cantleArchPts = [];
        for (let i = 0; i <= 8; i++) {
            const ang = (-0.56 + (i / 8) * 1.12);
            const sp = torsoSpec.evalSurfaceAt(cantleZ, ang, 0.056 * S + Math.cos(ang * 2.2) * 0.058 * S);
            cantleArchPts.push(sp);
        }
        const cantleGeo = makeTaperedTube(cantleArchPts, 0.030 * S, 10, 8);
        bodyPivot.add(markNamedPart(makeMesh('saddle_cantle_arch', cantleGeo, matWood)));
        cantleGeo.dispose();

        // Belly girth cinch strap + side brass buckles
        const girthPts = [];
        for (let i = 0; i <= 14; i++) {
            const ang = (-Math.PI * 0.96 + (i / 14) * (Math.PI * 1.92));
            girthPts.push(torsoSpec.evalSurfaceAt(L.saddleZ + 0.05 * S, ang, 0.014 * S));
        }
        const girthGeo = makeTaperedTube(girthPts, 0.016 * S, 16, 6, { profile: 'strap', aspect: 0.45 });
        bodyPivot.add(makeMesh('saddle_girth_strap', girthGeo, matLeather));
        girthGeo.dispose();

        // Woven tapestry skirt panels with 512px Andean geometric decal on both flanks
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const skFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ, sgn * Math.PI * 0.46, 0.026 * S);
            const skGeo = makeRoundedBox(0.022 * S, 0.22 * S, 0.40 * S, 0.008 * S, 2, 2.4);
            const skMesh = makeMesh(`woven_skirt_panel_${side}`, skGeo, matWoven);
            skMesh.position.set(skFrame.pos[0], skFrame.pos[1], skFrame.pos[2]);
            skMesh.rotation.z = -sgn * 0.14;
            bodyPivot.add(skMesh);
            skGeo.dispose();

            mountSurfaceDecal(`woven_tapestry_decal_${side}`, skMesh, matTapestryDecal, [0.36 * S, 0.18 * S], {
                face: side === 'l' ? '+x' : '-x',
                surfaceOffset: 0.0045,
                conformToSurface: 'auto',
                parent: bodyPivot
            });

            // Hanging colorful wool pom-pom tassels along the bottom edge of the woven skirt
            for (let t = 0; t < 3; t++) {
                const tz = L.saddleZ + (-0.13 + t * 0.13) * S;
                const tp = torsoSpec.evalSurfaceAt(tz, sgn * Math.PI * 0.62, 0.026 * S);
                const rPom = 0.022 * S;
                const pomGeo = makeSmoothBlob(rPom, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.0, seed: 401 + t * 11 + (side === 'l' ? 0 : 5) });
                const pomMesh = makeMesh(`skirt_tassel_${side}_${t}`, pomGeo, t % 2 === 0 ? matTassel : matWovenAlt);
                pomMesh.position.set(tp[0] + sgn * 0.008 * S, tp[1] - 0.015 * S, tp[2]);
                bodyPivot.add(pomMesh);
                pomGeo.dispose();
            }
        }

        // HERO ASYMMETRY #1 (Right flank): Surface-conformed rolled woven bedroll behind saddle
        buildSaddleBedroll('alpaca_bedroll_r', torsoSpec, { cloth: matWovenAlt, strap: matLeather, buckle: matBrass }, {
            scale: S,
            zCenter: L.saddleZ - 0.24 * S,
            placement: 'flank_longitudinal',
            side: 'r',
            parent: bodyPivot
        });

        // HERO ASYMMETRY #2 (Left flank): Woven explorer saddlebag satchel with leather flap & brass clasp
        const bagThick = 0.11 * S;
        const bagFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.22 * S, Math.PI * 0.46, bagThick * 0.5 - 0.016 * S);
        const bagGroup = markNamedPart(makeGroup('alpaca_saddlebag_l'));
        bagGroup.position.set(bagFrame.pos[0], bagFrame.pos[1], bagFrame.pos[2]);
        bagGroup.rotation.set(0.06, 0.08, -0.18);
        bodyPivot.add(bagGroup);

        const bagBodyGeo = makeRoundedBox(bagThick, 0.21 * S, 0.24 * S, 0.024 * S, 2, 2.4);
        bagGroup.add(makeMesh('saddlebag_body_l', bagBodyGeo, matWovenAlt));
        bagBodyGeo.dispose();

        const bagFlapGeo = makeRoundedBox(bagThick * 0.62, 0.10 * S, 0.25 * S, 0.016 * S, 2, 2.4);
        const bagFlap = makeMesh('saddlebag_flap_l', bagFlapGeo, matLeather);
        bagFlap.position.set(bagThick * 0.28, 0.065 * S, 0);
        bagFlap.rotation.z = -0.14;
        bagGroup.add(bagFlap);
        bagFlapGeo.dispose();

        const claspGeo = makeRoundedBox(0.018 * S, 0.036 * S, 0.032 * S, 0.005 * S, 1, 2.5);
        const clasp = makeMesh('saddlebag_clasp_l', claspGeo, matBrass);
        clasp.position.set(bagThick * 0.56, 0.015 * S, 0);
        bagGroup.add(clasp);
        claspGeo.dispose();
    }

    // Woven chest breastplate collar with hanging brass wind-bells & wool tassels (gearTier >= 2)
    if (gearTier >= 2) {
        const chestStrapPts = [];
        for (let i = 0; i <= 10; i++) {
            const ang = -Math.PI * 0.52 + (i / 10) * Math.PI * 1.04;
            const zCurve = L.frontZ + 0.14 * S + Math.cos(ang * 1.4) * 0.10 * S;
            const clampedZ = Math.min(L.halfL * 0.84, zCurve);
            const p = torsoSpec.evalSurfaceAt(clampedZ, Math.PI - ang * 0.58, 0.026 * S);
            chestStrapPts.push(p);
        }
        const chestStrapGeo = makeTaperedTube(chestStrapPts, 0.024 * S, 14, 6, { profile: 'strap', aspect: 0.42 });
        bodyPivot.add(markNamedPart(makeMesh('alpaca_chest_martingale', chestStrapGeo, matWoven)));
        chestStrapGeo.dispose();

        const bellGeo = makeLatheProfile([
            [0, 0], [0.010 * S, 0.006 * S], [0.026 * S, -0.022 * S], [0.030 * S, -0.044 * S], [0.024 * S, -0.048 * S], [0, -0.042 * S]
        ], 10);
        for (let b = -1; b <= 1; b++) {
            const angBell = Math.PI + b * 0.34;
            const bp = torsoSpec.evalSurfaceAt(L.halfL * 0.80, angBell, 0.036 * S);
            const bell = makeMesh(`chest_wind_bell_${b + 1}`, bellGeo, matBrass);
            bell.position.set(bp[0], bp[1] - 0.012 * S, bp[2] + 0.024 * S);
            bell.rotation.z = b * 0.16 + (rand() - 0.5) * 0.06;
            bodyPivot.add(bell);

            const rBellTassel = 0.020 * S;
            const btGeo = makeSmoothBlob(rBellTassel, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.8, seed: 503 + b * 17 });
            const bt = makeMesh(`chest_bell_tassel_${b + 1}`, btGeo, b === 0 ? matTassel : matWovenAlt);
            bt.position.set(bp[0], bp[1] - 0.068 * S, bp[2] + 0.024 * S);
            bodyPivot.add(bt);
            btGeo.dispose();
        }
        bellGeo.dispose();
    }

    // High-altitude Cloud-Lantern crook (left rear) & shoulder breeze-scroll emblems (gearTier >= 3)
    if (gearTier >= 3) {
        const crookBase = torsoSpec.evalSurfaceAt(L.saddleZ - 0.24 * S, Math.PI * 0.22, 0.024 * S);
        const crookPts = [
            [crookBase[0], crookBase[1] - 0.02 * S, crookBase[2]],
            [crookBase[0] + 0.09 * S, crookBase[1] + 0.16 * S, crookBase[2] - 0.04 * S],
            [crookBase[0] + 0.15 * S, crookBase[1] + 0.34 * S, crookBase[2] - 0.06 * S],
            [crookBase[0] + 0.22 * S, crookBase[1] + 0.38 * S, crookBase[2] - 0.04 * S],
            [crookBase[0] + 0.26 * S, crookBase[1] + 0.32 * S, crookBase[2] - 0.03 * S]
        ];
        const crookGeo = makeTaperedTube(crookPts, [0.016 * S, 0.014 * S, 0.012 * S, 0.011 * S, 0.009 * S], 14, 8);
        bodyPivot.add(markNamedPart(makeMesh('expedition_lantern_crook', crookGeo, matBrass)));
        crookGeo.dispose();

        const lantTip = crookPts[4];
        const lantCapGeo = makeLatheProfile([
            [0, 0], [0.042 * S, -0.024 * S], [0.046 * S, -0.034 * S], [0, -0.034 * S]
        ], 10);
        const lantCap = makeMesh('expedition_lantern_cap', lantCapGeo, matBrass);
        lantCap.position.set(lantTip[0], lantTip[1], lantTip[2]);
        bodyPivot.add(lantCap);
        lantCapGeo.dispose();

        const lantCoreGeo = makeLatheProfile([
            [0, -0.030 * S], [0.032 * S, -0.040 * S], [0.038 * S, -0.074 * S], [0.030 * S, -0.106 * S], [0, -0.114 * S]
        ], 10);
        const lantCore = makeMesh('expedition_lantern_core', lantCoreGeo, matGlow);
        lantCore.position.set(lantTip[0], lantTip[1], lantTip[2]);
        bodyPivot.add(lantCore);
        lantCoreGeo.dispose();

        const lantBotGeo = makeLatheProfile([
            [0, -0.108 * S], [0.034 * S, -0.114 * S], [0.018 * S, -0.138 * S], [0, -0.152 * S]
        ], 10);
        const lantBot = makeMesh('expedition_lantern_base', lantBotGeo, matBrass);
        lantBot.position.set(lantTip[0], lantTip[1], lantTip[2]);
        bodyPivot.add(lantBot);
        lantBotGeo.dispose();

        // Carved shoulder breeze-charm plates on front harness
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const shFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.04 * S, sgn * Math.PI * 0.44, 0.032 * S);
            const charmGeo = makeRoundedBox(0.022 * S, 0.095 * S, 0.135 * S, 0.008 * S, 2, 2.4);
            const charm = makeMesh(`shoulder_cloud_emblem_${side}`, charmGeo, matBrass);
            charm.position.set(shFrame.pos[0], shFrame.pos[1], shFrame.pos[2]);
            charm.rotation.z = -sgn * 0.16;
            bodyPivot.add(charm);
            charmGeo.dispose();
        }
    }

    // Mandatory Rider Seat, Swinging Stirrups, Bridle, Head & Saddlebag Sockets
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, (gearTier >= 1 ? 0.056 : 0.022) * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = markNamedPart(mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [
            sgn * (sMid.rx + 0.032 * S),
            sMid.cy + 0.06 * S,
            L.saddleZ + 0.05 * S
        ], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 35], z: [-15, 25] }
        }));

        if (gearTier >= 1) {
            const strapGeo = makeRoundedBox(0.012 * S, L.stirrupDrop * 0.80, 0.030 * S, 0.004 * S, 1, 2.5);
            const strap = makeMesh(`stirrup_strap_${side}`, strapGeo, matLeather);
            strap.position.set(0, -L.stirrupDrop * 0.40, 0);
            stPivot.add(strap);
            strapGeo.dispose();

            const treadGeo = makeRoundedBox(0.026 * S, 0.016 * S, 0.088 * S, 0.005 * S, 1, 2.6);
            const tread = makeMesh(`stirrup_tread_${side}`, treadGeo, matBrass);
            tread.position.set(0, -L.stirrupDrop, 0);
            stPivot.add(tread);
            treadGeo.dispose();

            const archPts = [
                [0, -L.stirrupDrop + 0.008 * S, -0.040 * S],
                [0, -L.stirrupDrop + 0.072 * S, -0.036 * S],
                [0, -L.stirrupDrop + 0.098 * S, 0],
                [0, -L.stirrupDrop + 0.072 * S, 0.036 * S],
                [0, -L.stirrupDrop + 0.008 * S, 0.040 * S]
            ];
            const archGeo = makeTaperedTube(archPts, 0.008 * S, 10, 6);
            stPivot.add(makeMesh(`stirrup_arch_${side}`, archGeo, matBrass));
            archGeo.dispose();
        }

        addSocket(`stirrup_${side}`, stPivot, [0, -L.stirrupDrop, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });

        const bridlePt = evalCreatureHeadPoint(headSpec, 0.76, sgn * 68, 0.016 * S);
        addSocket(`bridle_${side}`, headOffset, bridlePt, [0, 0, 0], { accepts: ['reins_anchor'] });

        const sbPt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.22 * S, sgn * Math.PI * 0.46, 0.042 * S);
        addSocket(`saddlebag_${side}`, bodyPivot, sbPt, [0, sgn * Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });
    }

    const headTopPt = evalCreatureHeadPoint(headSpec, 0.26, 0, 0.085 * S);
    addSocket('head_top', headOffset, headTopPt, [0, 0, 0], { accepts: ['hat', 'vfx_status'] });

    const mouthPt = evalCreatureHeadPoint(headSpec, 0.96, 180, 0.020 * S);
    addSocket('mouth_fx', headOffset, mouthPt, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_alpaca_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(neckRes.neckPivot, { name: 'col_alpaca_neck', type: 'capsule', parentNode: neckRes.neckPivot, layer: 'creature', axis: 'y' });

    const avgLeg = (legLengths.f + legLengths.r) * 0.5;
    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(avgLeg.toFixed(4)),
            frontLegLength: Number(legLengths.f.toFixed(4)),
            rearLegLength: Number(legLengths.r.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2 + 0.04 * S).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number(L.stirrupDrop.toFixed(4))
        }
    });
}