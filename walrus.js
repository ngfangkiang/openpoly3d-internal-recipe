// Asset: walrus | Pack: underwater | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Arctic Walrus (aquatic_flyer rig, skinned propulsion tail, articulated flippers & jaw, optional explorer gear)

export const meta = {
    id: 'walrus',
    name: 'Arctic Walrus',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'tusk_charge', 'arctic_companion'],
    sceneTags: ['walrus', 'pinniped', 'arctic', 'marine', 'underwater', 'mammal', 'vinyl_chibi'],
    region: ['arctic'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_tusk', options: ['warm_tusk', 'arctic_slate', 'cinnamon_bull'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.35, min: 1.20, max: 1.55, step: 0.05 },
        tuskLength: { type: 'number', group: 'proportion', default: 0.34, min: 0.24, max: 0.46, step: 0.02 },
        hasExplorerGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arctic Walrus', values: { colorway: 'warm_tusk', accentColor: '', bodyLength: 1.35, tuskLength: 0.34, hasExplorerGear: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Walrus Calf', values: { colorway: 'arctic_slate', accentColor: '', bodyLength: 1.20, tuskLength: 0.24, hasExplorerGear: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Tusk Bull', values: { colorway: 'cinnamon_bull', accentColor: '', bodyLength: 1.55, tuskLength: 0.46, hasExplorerGear: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Polar Night Watch', values: { colorway: 'arctic_slate', accentColor: '#FF9E2C', bodyLength: 1.38, tuskLength: 0.36, hasExplorerGear: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wild Tundra Bull', values: { colorway: 'cinnamon_bull', accentColor: '#2F6FD6', bodyLength: 1.45, tuskLength: 0.42, hasExplorerGear: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['arctic_narwhal', 'emperor_penguin', 'harp_seal_pup', 'glacier_orca'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureFin, buildCreatureTail, makeTaperedTube, makeCurvedPatch, makeSmoothBlob,
        makeLoftSurface, makeLatheProfile, makeRoundedBox,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_tusk', 'arctic_slate', 'cinnamon_bull'], 'warm_tusk');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.20, 1.55, 1.35);
    const tuskLength = clamp(options.tuskLength, 0.24, 0.46, 0.34);
    const hasExplorerGear = options.hasExplorerGear !== undefined ? Boolean(options.hasExplorerGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, tuskLength, hasExplorerGear, nightMode, scale: S });

    const PALETTES = {
        warm_tusk: { body: '#8E6A56', belly: '#C4A690', hideDark: '#5E4438', muzzle: '#A67E68', scarf: '#C93B4B', glow: '#FF9E2C', iris: '#3A2A1E' },
        arctic_slate: { body: '#66717D', belly: '#A4B0BC', hideDark: '#434C57', muzzle: '#7E8A96', scarf: '#2F6FD6', glow: '#00E5FF', iris: '#1E2C3A' },
        cinnamon_bull: { body: '#9B5E3F', belly: '#CFA082', hideDark: '#693B25', muzzle: '#B37352', scarf: '#3B8C5A', glow: '#FF9E2C', iris: '#3D2214' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_tusk;
    const scarfHex = resolveHex(accentColor, pal.scarf);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.34 * S,
        chestRy: 0.32 * S,
        headLen: 0.44 * S,
        craniumW: 0.34 * S,
        craniumH: 0.30 * S,
        snoutW: 0.27 * S,
        snoutH: 0.22 * S,
        tuskLen: tuskLength * S,
        rTuskBase: 0.032 * S,
        rWhisker: 0.008 * S,
        flipperSpan: 0.42 * S,
        tailLen: 0.48 * S,
        rCompass: 0.056 * S,
        rLantern: 0.058 * S,
        hasExplorerGear
    });

    const matBody = makeMat('mat_walrus_body', 'organic_skin', { color: pal.body, roughness: 0.50, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm' });
    const matBelly = makeMat('mat_walrus_belly', 'organic_skin', { color: pal.belly, roughness: 0.54, metalness: 0.02, aoMode: 'warm' });
    const matHideDark = makeMat('mat_walrus_hide_dark', 'secondary_trim', { color: pal.hideDark, roughness: 0.58, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matMuzzle = makeMat('mat_walrus_muzzle', 'organic_skin', { color: pal.muzzle, roughness: 0.46, metalness: 0.02, aoMode: 'warm' });
    const matIvory = makeMat('mat_walrus_ivory', 'primary_surface', { color: '#F5EAD6', roughness: 0.34, metalness: 0.04, microKind: 'horn_bone' });
    const matWhisker = makeMat('mat_walrus_whisker', 'secondary_trim', { color: '#E8D9C0', roughness: 0.48, metalness: 0.02 });
    const matBarnacle = makeMat('mat_walrus_barnacle', 'stone_mineral', { color: '#D6D2C4', roughness: 0.88, metalness: 0.02 });
    const matScarf = makeMat('mat_walrus_scarf', 'cloth_accent', { color: scarfHex, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_walrus_leather', 'wood_natural', { color: '#5A3A22', roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_walrus_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlass = makeMat('mat_walrus_glass', 'glass_clear', { color: '#BCE8FA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide });
    const matGlow = makeMat('mat_walrus_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const compassDecalMat = makeCanvasDecal('mat_walrus_compass_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'maritime_compass', { bgColor: '#FFF6E5', primaryColor: '#5A3A22', accentColor: '#C93B4B', transparentBg: false });
    }, { size: 256, roughness: 0.36, metalness: 0.08, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_tusk;
        const sc = rHex(applied.accentColor, p.scarf);
        const gl = rHex(applied.accentColor, p.glow);
        if (matByName.mat_walrus_body) matByName.mat_walrus_body.color.set(p.body);
        if (matByName.mat_walrus_belly) matByName.mat_walrus_belly.color.set(p.belly);
        if (matByName.mat_walrus_hide_dark) matByName.mat_walrus_hide_dark.color.set(p.hideDark);
        if (matByName.mat_walrus_muzzle) matByName.mat_walrus_muzzle.color.set(p.muzzle);
        if (matByName.mat_walrus_scarf) matByName.mat_walrus_scarf.color.set(sc);
        if (matByName.mat_walrus_glow) {
            matByName.mat_walrus_glow.color.set(gl);
            setDayEmissive(matByName.mat_walrus_glow, gl, 0.28);
            setNightEmissive(matByName.mat_walrus_glow, gl, 1.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-20, 20] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.86, 0.62, 0.025 * S, {
        dorsalRidge: 0.04,
        sternalKeel: 0.03,
        bellyFlat: 0.22,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.02, flankTuck: 0.03, haunchFlare: 0.06 }
    });
    bodyPivot.add(markNamedPart(makeMesh('walrus_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 22, radialSeg: 18 }), matBody)));

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.30, L.len * 0.56, 0.012 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.88 });
    const bellyMesh = makeMesh('walrus_belly', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, 0.02 * S);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    const foldZList = [L.halfL * 0.60, L.halfL * 0.38, L.halfL * 0.14];
    for (const [idx, zPos] of foldZList.entries()) {
        const foldPts = [];
        for (let i = 0; i <= 10; i++) {
            const ang = -Math.PI * 0.62 + (Math.PI * 1.24) * (i / 10);
            const zWobble = zPos + Math.cos(ang * 2) * 0.018 * S;
            foldPts.push(torsoSpec.evalSurfaceAt(zWobble, ang, -0.006 * S));
        }
        const rFold = (0.034 - idx * 0.004) * S;
        const foldGeo = makeTaperedTube(foldPts, [rFold * 0.55, rFold, rFold * 0.92, rFold, rFold * 0.55], 16, 8);
        bodyPivot.add(makeMesh(`walrus_blubber_fold_${idx + 1}`, foldGeo, idx === 1 ? matHideDark : matBody));
        foldGeo.dispose();
    }

    const tubercleSpecs = [
        { z: L.halfL * 0.48, ang: 0.42, r: 0.028 * S },
        { z: L.halfL * 0.30, ang: -0.52, r: 0.032 * S },
        { z: L.halfL * 0.22, ang: 0.26, r: 0.024 * S },
        { z: L.halfL * 0.05, ang: -0.28, r: 0.026 * S },
        { z: -L.halfL * 0.14, ang: 0.48, r: 0.022 * S }
    ];
    for (const [idx, tb] of tubercleSpecs.entries()) {
        const pt = torsoSpec.evalSurfaceAt(tb.z, tb.ang, -0.008 * S);
        const tubGeo = makeSmoothBlob(tb.r, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 2.4, scaleX: 1.15, scaleY: 0.68, scaleZ: 1.20, seed: 31 + idx * 7 });
        const tubMesh = makeMesh(`walrus_tubercle_${idx + 1}`, tubGeo, matHideDark);
        tubMesh.position.set(pt[0], pt[1], pt[2]);
        tubMesh.rotation.set((rand() - 0.5) * 0.12, (rand() - 0.5) * 0.14, (rand() - 0.5) * 0.12);
        bodyPivot.add(tubMesh);
        tubGeo.dispose();
    }

    const barnacleSpecs = [
        { z: L.halfL * 0.42, ang: 0.78, r: 0.022 * S },
        { z: L.halfL * 0.34, ang: 0.90, r: 0.017 * S },
        { z: L.halfL * 0.46, ang: 0.96, r: 0.015 * S }
    ];
    for (const [idx, bn] of barnacleSpecs.entries()) {
        const frame = torsoSpec.evalSurfaceFrameAt(bn.z, bn.ang, -0.004 * S);
        const bGeo = makeLatheProfile([[0, 0], [bn.r, 0], [bn.r * 0.78, bn.r * 0.65], [bn.r * 0.45, bn.r * 0.85], [0, bn.r * 0.55]], 8);
        const bMesh = makeMesh(`walrus_barnacle_${idx + 1}`, bGeo, matBarnacle);
        bMesh.position.set(frame.pos[0], frame.pos[1], frame.pos[2]);
        const upVec = new THREE.Vector3(0, 1, 0);
        const nVec = new THREE.Vector3(frame.normal[0], frame.normal[1], frame.normal[2]).normalize();
        bMesh.quaternion.setFromUnitVectors(upVec, nVec);
        bodyPivot.add(bMesh);
        bGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.045 * S, L.halfL - 0.05 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const headSpec = {
        headProfile: 'default',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.02 * S,
        cheekFullness: 0.24
    };
    const headMesh = markNamedPart(makeMesh('walrus_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matBody,
        trim: matHideDark
    }, {
        archetypeRole: 'default',
        irisColor: pal.iris,
        pupilShape: 'round',
        skipNose: true,
        hasArticulatedJaw: true,
        fangPairs: 0
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;

        const padGeo = makeSmoothBlob(0.088 * S, { wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.0, scaleX: 1.08, scaleY: 0.96, scaleZ: 1.12, seed: sgn > 0 ? 11 : 19 });
        const padMesh = markNamedPart(makeMesh(`walrus_muzzle_pad_${side}`, padGeo, matMuzzle));
        padMesh.position.set(sgn * 0.068 * S, -0.028 * S, L.headLen * 0.74);
        padMesh.rotation.set(0.08, sgn * 0.16, -sgn * 0.10);
        headPivot.add(padMesh);
        padGeo.dispose();

        const nosGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.75, seed: 23 });
        const nosMesh = makeMesh(`walrus_nostril_${side}`, nosGeo, matHideDark);
        nosMesh.position.set(sgn * 0.036 * S, 0.036 * S, L.headLen * 0.79);
        nosMesh.rotation.set(-0.22, sgn * 0.24, 0);
        headPivot.add(nosMesh);
        nosGeo.dispose();

        const earPt = evalCreatureHeadPoint(headSpec, 0.22, sgn * 84, -0.008 * S);
        const earGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 8, amp: 0.08, scaleX: 0.65, scaleY: 1.15, scaleZ: 1.10, seed: 41 });
        const earMesh = makeMesh(`walrus_ear_fold_${side}`, earGeo, matHideDark);
        earMesh.position.set(earPt[0], earPt[1], earPt[2]);
        headPivot.add(earMesh);
        earGeo.dispose();

        const tuskX = sgn * 0.056 * S;
        const tuskZ = L.headLen * 0.72;
        const tuskY0 = -0.035 * S;
        const tuskPts = [
            [tuskX, tuskY0, tuskZ],
            [tuskX * 1.06, tuskY0 - L.tuskLen * 0.36, tuskZ + 0.028 * S],
            [tuskX * 0.98, tuskY0 - L.tuskLen * 0.74, tuskZ + 0.024 * S],
            [tuskX * 0.84, tuskY0 - L.tuskLen, tuskZ + 0.008 * S]
        ];
        const tuskGeo = makeTaperedTube(tuskPts, [L.rTuskBase, L.rTuskBase * 0.84, L.rTuskBase * 0.56, L.rTuskBase * 0.16], 14, 10);
        headPivot.add(markNamedPart(makeMesh(`walrus_tusk_${side}`, tuskGeo, matIvory)));
        tuskGeo.dispose();

        const collarGeo = makeLatheProfile([
            [0, -0.014 * S],
            [L.rTuskBase * 1.28, -0.014 * S],
            [L.rTuskBase * 1.32, 0.006 * S],
            [L.rTuskBase * 1.10, 0.018 * S],
            [0, 0.018 * S]
        ], 10);
        const collarMesh = makeMesh(`walrus_tusk_collar_${side}`, collarGeo, matHideDark);
        collarMesh.position.set(tuskX, tuskY0 - 0.024 * S, tuskZ + 0.006 * S);
        collarMesh.rotation.x = 0.08;
        headPivot.add(collarMesh);
        collarGeo.dispose();

        const whiskerRows = [
            { dy: 0.014 * S, dz: 0.022 * S, spreadX: 0.115 * S, dropY: -0.032 * S, fwdZ: 0.042 * S },
            { dy: -0.004 * S, dz: 0.028 * S, spreadX: 0.135 * S, dropY: -0.056 * S, fwdZ: 0.034 * S },
            { dy: -0.024 * S, dz: 0.020 * S, spreadX: 0.120 * S, dropY: -0.072 * S, fwdZ: 0.020 * S },
            { dy: -0.040 * S, dz: 0.006 * S, spreadX: 0.095 * S, dropY: -0.084 * S, fwdZ: 0.005 * S }
        ];
        for (const [wIdx, wr] of whiskerRows.entries()) {
            const w0 = [sgn * 0.064 * S, -0.028 * S + wr.dy, L.headLen * 0.75 + wr.dz];
            const w1 = [w0[0] + sgn * wr.spreadX * 0.52, w0[1] + wr.dropY * 0.42, w0[2] + wr.fwdZ * 0.65];
            const w2 = [w0[0] + sgn * wr.spreadX, w0[1] + wr.dropY, w0[2] + wr.fwdZ];
            const wGeo = makeTaperedTube([w0, w1, w2], [L.rWhisker, L.rWhisker * 0.72, L.rWhisker * 0.28], 8, 6);
            headPivot.add(makeMesh(`walrus_whisker_${side}_${wIdx + 1}`, wGeo, matWhisker));
            wGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pPt = torsoSpec.evalSurfaceAt(L.halfL * 0.34, sgn * (114 * Math.PI / 180), -0.03 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, pPt, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-35, 35], y: [-35, 35], z: [-30, 30] }
        }));
        const finOff = makeOffsetGroup(finPivot, `fin_${side}_offset`, { rot: [0.10, -sgn * 0.18, -sgn * 0.26] });
        buildCreatureFin(`walrus_flipper_${side}`, null, matHideDark, {
            scale: S,
            placement: `pectoral_${side}`,
            zStart: 0.13 * S,
            zEnd: -0.13 * S,
            finSpan: L.flipperSpan,
            sweepBack: 0.16 * S,
            thickness: 0.044 * S,
            rayCount: 4,
            rayMat: matBody,
            parent: finOff
        });

        for (let c = 0; c < 3; c++) {
            const frac = 0.76 + c * 0.08;
            const clawGeo = makeSmoothBlob(0.012 * S, { wSeg: 6, hSeg: 6, amp: 0.05, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.85, seed: 61 + c });
            const claw = makeMesh(`walrus_flipper_claw_${side}_${c + 1}`, clawGeo, matIvory);
            claw.position.set(sgn * (L.flipperSpan * frac * 0.82), -0.008 * S, (-0.04 - c * 0.045) * S);
            finOff.add(claw);
            clawGeo.dispose();
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S,
        style: 'aquatic_propulsion',
        name: 'walrus_tail',
        length: L.tailLen,
        rMid: 0.13 * S,
        rTip: 0.068 * S,
        boneCount: 3,
        bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-22, 22], y: [-32, 32] } });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hindPts = [
            [sgn * 0.025 * S, 0, 0.028 * S],
            [sgn * 0.11 * S, -0.012 * S, -0.10 * S],
            [sgn * 0.19 * S, -0.018 * S, -0.24 * S]
        ];
        const hindGeo = makeLoftSurface(hindPts, [
            { t: 0, profile: 'airfoil', thickness: 0.042 * S, chord: 0.11 * S },
            { t: 0.55, profile: 'airfoil', thickness: 0.028 * S, chord: 0.145 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.014 * S, chord: 0.095 * S }
        ], { tubularSeg: 10, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
        tailRes.tipBone.add(markNamedPart(makeMesh(`walrus_hind_flipper_${side}`, hindGeo, matHideDark)));
        hindGeo.dispose();
    }

    const tailNubGeo = makeSmoothBlob(0.042 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.95, scaleY: 0.85, scaleZ: 1.25, seed: 73 });
    const tailNub = makeMesh('walrus_tail_nub', tailNubGeo, matBody);
    tailNub.position.set(0, 0.022 * S, -0.02 * S);
    tailRes.tipBone.add(tailNub);
    tailNubGeo.dispose();

    if (L.hasExplorerGear) {
        const scarfZ = L.halfL * 0.68;
        const scarfPts = [];
        for (let i = 0; i <= 16; i++) {
            const ang = (i / 16) * Math.PI * 2;
            scarfPts.push(torsoSpec.evalSurfaceAt(scarfZ + Math.cos(ang) * 0.02 * S, ang, 0.014 * S));
        }
        const scarfGeo = makeTaperedTube(scarfPts, 0.046 * S, 20, 8, { closed: true, profile: 'strap', aspect: 0.58 });
        bodyPivot.add(markNamedPart(makeMesh('walrus_scarf_collar', scarfGeo, matScarf)));
        scarfGeo.dispose();

        const tailStart = torsoSpec.evalSurfaceAt(scarfZ, 0.72, 0.018 * S);
        const tailMid = torsoSpec.evalSurfaceAt(scarfZ - 0.14 * S, 0.92, 0.026 * S);
        const tailEnd = torsoSpec.evalSurfaceAt(scarfZ - 0.30 * S, 1.08, 0.032 * S);
        const scarfTailGeo = makeTaperedTube([tailStart, tailMid, tailEnd], [0.042 * S, 0.052 * S, 0.036 * S], 12, 8, { profile: 'ribbon', aspect: 0.34, normalHint: [1, 0.3, 0] });
        bodyPivot.add(makeMesh('walrus_scarf_tail', scarfTailGeo, matScarf));
        scarfTailGeo.dispose();

        const compAnchor = torsoSpec.evalSurfaceAt(scarfZ + 0.02 * S, 0.32, 0.042 * S);
        const compGeo = makeLatheProfile([
            [0, -0.016 * S],
            [L.rCompass, -0.016 * S],
            [L.rCompass * 1.04, 0],
            [L.rCompass * 0.96, 0.016 * S],
            [0, 0.016 * S]
        ], 14);
        const compMesh = markNamedPart(makeMesh('walrus_compass_casing', compGeo, matBrass));
        compMesh.position.set(compAnchor[0], compAnchor[1], compAnchor[2]);
        compMesh.rotation.set(Math.PI * 0.5 - 0.18, 0.28, 0);
        bodyPivot.add(compMesh);
        compGeo.dispose();

        mountSurfaceDecal('walrus_compass_face', compMesh, compassDecalMat, [L.rCompass * 1.56, L.rCompass * 1.56], {
            face: '+y',
            shape: 'circle',
            surfaceOffset: 0.0045 * S,
            conformToSurface: false
        });

        const strapZ = L.halfL * 0.06;
        const strapPts = [];
        for (let i = 0; i <= 18; i++) {
            const ang = (i / 18) * Math.PI * 2;
            strapPts.push(torsoSpec.evalSurfaceAt(strapZ, ang, 0.008 * S));
        }
        const strapGeo = makeTaperedTube(strapPts, 0.020 * S, 22, 8, { closed: true, profile: 'strap', aspect: 0.42 });
        bodyPivot.add(makeMesh('walrus_harness_strap', strapGeo, matLeather));
        strapGeo.dispose();

        const lanPt = torsoSpec.evalSurfaceAt(strapZ, -1.25, 0.052 * S);
        const lanHost = torsoSpec.evalSurfaceAt(strapZ, -1.25, -0.015 * S);
        makeStrutBetween('walrus_lantern_bracket', lanHost, lanPt, [0.012 * S, 0.010 * S], matBrass, { embed: 0.012 * S, parent: bodyPivot });

        const lanCapGeo = makeLatheProfile([
            [0, -0.068 * S],
            [L.rLantern * 0.92, -0.068 * S],
            [L.rLantern * 1.02, -0.048 * S],
            [L.rLantern * 0.85, -0.042 * S],
            [0, -0.042 * S]
        ], 12);
        const lanBase = markNamedPart(makeMesh('walrus_lantern_base', lanCapGeo, matBrass));
        lanBase.position.set(lanPt[0], lanPt[1], lanPt[2]);
        bodyPivot.add(lanBase);
        lanCapGeo.dispose();

        const lanTopGeo = makeLatheProfile([
            [0, 0.042 * S],
            [L.rLantern * 1.05, 0.042 * S],
            [L.rLantern * 0.82, 0.068 * S],
            [L.rLantern * 0.35, 0.088 * S],
            [0, 0.094 * S]
        ], 12);
        const lanTop = makeMesh('walrus_lantern_cap', lanTopGeo, matBrass);
        lanTop.position.set(lanPt[0], lanPt[1], lanPt[2]);
        bodyPivot.add(lanTop);
        lanTopGeo.dispose();

        const lanGlassGeo = makeLatheProfile([
            [0, -0.044 * S],
            [L.rLantern * 0.82, -0.044 * S],
            [L.rLantern * 0.90, 0],
            [L.rLantern * 0.82, 0.044 * S],
            [0, 0.044 * S]
        ], 12);
        const lanGlass = makeMesh('walrus_lantern_glass', lanGlassGeo, matGlass, false);
        lanGlass.position.set(lanPt[0], lanPt[1], lanPt[2]);
        bodyPivot.add(lanGlass);
        lanGlassGeo.dispose();

        const lanCoreGeo = makeRoundedBox(L.rLantern * 0.68, L.rLantern * 0.86, L.rLantern * 0.68, L.rLantern * 0.24, 2);
        const lanCore = makeMesh('walrus_lantern_core', lanCoreGeo, matGlow, false);
        lanCore.position.set(lanPt[0], lanPt[1], lanPt[2]);
        bodyPivot.add(lanCore);
        lanCoreGeo.dispose();
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.56, L.headLen * 0.16], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.05 * S, L.headLen * 0.78], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('back_mount', bodyPivot, [0, sMid.topY + 0.01 * S, 0], [0, Math.PI, 0], { accepts: ['backpack', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_walrus_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'creature' });
    addCollider({ name: 'col_walrus_head', type: 'sphere', parentNode: headPivot, center: [0, 0, L.headLen * 0.36], radius: L.craniumW * 0.62, layer: 'creature' });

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