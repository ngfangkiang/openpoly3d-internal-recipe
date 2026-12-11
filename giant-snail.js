// Asset: giant_snail | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi Giant Snail expedition mount with helicospiral shell, articulated eyestalks, and tiered harness.
export const meta = {
    id: 'giant_snail',
    name: 'Giant Snail Mount',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['mount', 'snail', 'gastropod', 'fantasy', 'woodland', 'creature'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'forest_amber', options: ['forest_amber', 'jade_moss', 'twilight_amethyst'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shellScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        bodyLength: { type: 'number', group: 'proportion', default: 1.68, min: 1.44, max: 1.92, step: 0.06 },
        harnessTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forest Amber Mount', values: { colorway: 'forest_amber', accentColor: '', shellScale: 1.0, bodyLength: 1.68, harnessTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Forest Snail', values: { colorway: 'forest_amber', accentColor: '', shellScale: 0.84, bodyLength: 1.44, harnessTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Royal Caravan Snail', values: { colorway: 'jade_moss', accentColor: '', shellScale: 1.20, bodyLength: 1.92, harnessTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Bioluminescent Twilight', values: { colorway: 'twilight_amethyst', accentColor: '#00E5FF', shellScale: 1.05, bodyLength: 1.72, harnessTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Saddled Moss Courier', values: { colorway: 'jade_moss', accentColor: '#FF9E2C', shellScale: 0.94, bodyLength: 1.62, harnessTier: 1, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['woodland_ranger_rider', 'glowing_mushroom_cluster', 'expedition_brass_lantern', 'mossy_forest_stump'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeGroup, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, buildStylizedEye,
        makeConformedSaddlePad, buildSaddleBedroll,
        makeTaperedTube, makeRoundedBox, makeSmoothBlob, makeLatheProfile, makeCurvedPatch, makeSubdividedSheet, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['forest_amber', 'jade_moss', 'twilight_amethyst'], 'forest_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shellScale = clamp(options.shellScale, 0.82, 1.22, 1.0);
    const bodyLength = clamp(options.bodyLength, 1.44, 1.92, 1.68);
    const harnessTier = clampInt(options.harnessTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, shellScale, bodyLength, harnessTier, nightMode, scale: S });

    const PALETTES = {
        forest_amber: {
            skin: '#D6B892', sole: '#F5E8D0', shell: '#A85C32', shellTrim: '#E2A85C',
            leather: '#5A3A22', cloth: '#3B8C5A', brass: '#D4A24C', iris: '#3A2318', glow: '#FF9E2C'
        },
        jade_moss: {
            skin: '#C9C4A4', sole: '#EFECE0', shell: '#3E7A58', shellTrim: '#8BC374',
            leather: '#6E4726', cloth: '#C93B4B', brass: '#D4A24C', iris: '#1E3D2F', glow: '#7CFF6B'
        },
        twilight_amethyst: {
            skin: '#9A8FB8', sole: '#DDD6EC', shell: '#4D3B73', shellTrim: '#8E6BC2',
            leather: '#3E2C3E', cloth: '#2F6FD6', brass: '#B8C4D0', iris: '#181430', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.forest_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        shellScale,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        bodyRx: 0.34 * S,
        bodyRy: 0.24 * S,
        bodyY: 0.19 * S,
        saddleZ: bodyLength * 0.21 * S,
        shellZ: -bodyLength * 0.14 * S,
        shellR: 0.34 * S * shellScale,
        rShellTube: 0.24 * S * shellScale,
        neckH: 0.34 * S,
        neckFwd: 0.26 * S,
        headLen: 0.34 * S,
        stalkLen: 0.28 * S,
        rEye: 0.044 * S,
        tailLen: 0.46 * S,
        stirrupDrop: 0.28 * S
    });

    const matSkin = makeMat('mat_snail_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matSole = makeMat('mat_snail_sole', 'primary_surface', { color: pal.sole, roughness: 0.50, metalness: 0.02 });
    const matBlush = makeMat('mat_snail_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.01 });
    const matShell = makeMat('mat_shell_main', 'stone_mineral', {
        color: pal.shell, roughness: 0.34, metalness: 0.06, clearcoat: 0.32, clearcoatRoughness: 0.24, microKind: 'horn_bone'
    });
    const matShellTrim = makeMat('mat_shell_trim', 'secondary_trim', { color: pal.shellTrim, roughness: 0.46, metalness: 0.04 });
    const matLeather = makeMat('mat_snail_leather', 'wood_natural', { color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_snail_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_snail_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#C8ECFF', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_snail_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_shell_crest_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2618';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.shellTrim;
        ctx.lineWidth = w * 0.05;
        ctx.lineCap = 'round';
        ctx.beginPath();
        for (let i = 0; i <= 48; i++) {
            const a = i * 0.22;
            const r = w * 0.03 + (i / 48) * w * 0.28;
            const px = w * 0.5 + Math.cos(a) * r;
            const py = h * 0.5 + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.fillStyle = pal.sole;
        ctx.font = `bold ${Math.round(h * 0.12)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('VOYAGER', w * 0.5, h * 0.86, w * 0.62);
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forest_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_snail_skin) matByName.mat_snail_skin.color.set(p.skin);
        if (matByName.mat_snail_sole) matByName.mat_snail_sole.color.set(p.sole);
        if (matByName.mat_shell_main) matByName.mat_shell_main.color.set(p.shell);
        if (matByName.mat_shell_trim) matByName.mat_shell_trim.color.set(p.shellTrim);
        if (matByName.mat_snail_leather) matByName.mat_snail_leather.color.set(p.leather);
        if (matByName.mat_snail_cloth) matByName.mat_snail_cloth.color.set(p.cloth);
        if (matByName.mat_snail_brass) matByName.mat_snail_brass.color.set(p.brass);
        if (matByName.mat_snail_glow) {
            matByName.mat_snail_glow.color.set(g);
            setDayEmissive(matByName.mat_snail_glow, g, 0.22);
            setNightEmissive(matByName.mat_snail_glow, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.bodyY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 12], y: [-25, 25], z: [-10, 10] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.bodyRx, L.bodyRy, 0.94, 0.86, 0.015 * S, {
        bellyFlat: 0.44, dorsalRidge: 0.02, sternalKeel: 0.0
    });
    const torsoMesh = markNamedPart(makeMesh('snail_mantle_body', torsoSpec.makeTorsoGeo({ tubularSeg: 22, radialSeg: 18 }), matSkin));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const sSaddle = torsoSpec.evalAtZ(L.saddleZ);
    const sShell = torsoSpec.evalAtZ(L.shellZ);

    const soleGeo = makeRoundedBox(L.bodyRx * 1.88, 0.065 * S, L.len * 0.92, 0.03 * S, 2, 2.3);
    const soleMesh = markNamedPart(makeMesh('snail_ventral_sole', soleGeo, matSole));
    soleMesh.position.set(0, sMid.botY + 0.024 * S, 0.02 * S);
    bodyPivot.add(soleMesh);
    soleGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const frillPts = [];
        const frillRad = [];
        for (let i = 0; i <= 10; i++) {
            const u = i / 10;
            const z = -L.halfL * 0.78 + u * L.len * 0.78;
            const pt = torsoSpec.evalSurfaceAt(z, sgn * Math.PI * 0.64, -0.012 * S);
            const waveY = Math.sin(u * Math.PI * 5 + sgn * 0.5) * 0.012 * S;
            frillPts.push([pt[0] + sgn * 0.016 * S, Math.max(sMid.botY + 0.026 * S, pt[1] + waveY), pt[2]]);
            const taper = Math.sin(u * Math.PI);
            frillRad.push((0.024 + 0.028 * taper) * S);
        }
        const frillGeo = makeTaperedTube(frillPts, frillRad, 20, 8, { profile: 'd_trim', aspect: 0.75 });
        bodyPivot.add(makeMesh(`snail_foot_frill_${side}`, frillGeo, matSole));
        frillGeo.dispose();

        for (let m = 0; m < 3; m++) {
            const zSpot = -L.halfL * 0.45 + m * L.len * 0.28;
            const frame = torsoSpec.evalSurfaceFrameAt(zSpot, sgn * 1.05, 0.004 * S);
            const spotGeo = makeCurvedPatch(0.11 * S, 0.065 * S, 0.010 * S, 0.9, 0.5, { segX: 5, segY: 3, oval: 0.9 });
            const spot = makeMesh(`snail_skin_spot_${side}_${m}`, spotGeo, matShellTrim);
            spot.position.set(...frame.pos);
            spot.rotation.set(...frame.rotLongitudinal);
            bodyPivot.add(spot);
            spotGeo.dispose();
        }
    }

    const headSpec = {
        headProfile: 'gastropod_soft', headLen: L.headLen,
        craniumW: 0.23 * S, craniumH: 0.19 * S, snoutW: 0.17 * S, snoutH: 0.12 * S, snoutDrop: 0.03 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matSkin, {
        scale: S, name: 'snail_neck', zNeck: L.halfL * 0.78,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.165 * S, rMid: 0.135 * S, rTip: 0.105 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-45, 45], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('snail_head', makeCreatureHeadLoft(headSpec), matSkin));
    headOffset.add(headMesh);
    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matSkin, trim: matShellTrim }, {
        faceHost: headOffset, archetypeRole: 'gastropod_soft', skipEyes: true, skipNose: true, hasArticulatedJaw: false
    });

    const smilePts = [[-0.055 * S, -0.048 * S, L.headLen * 0.66], [0, -0.062 * S, L.headLen * 0.73], [0.055 * S, -0.048 * S, L.headLen * 0.66]];
    const smileGeo = makeTaperedTube(smilePts, [0.006 * S, 0.008 * S, 0.006 * S], 10, 6);
    headOffset.add(makeMesh('snail_mouth_smile', smileGeo, matLeather));
    smileGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheekPt = evalCreatureHeadPoint(headSpec, 0.68, sgn * 56, -0.004 * S);
        const blushGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, scaleX: 1.25, scaleY: 0.78, scaleZ: 0.65 });
        const blush = makeMesh(`snail_cheek_blush_${side}`, blushGeo, matBlush);
        blush.position.set(...cheekPt);
        headOffset.add(blush);
        blushGeo.dispose();

        const stalkRoot = evalCreatureHeadPoint(headSpec, 0.48, sgn * 34, -0.014 * S);
        const stalkPivot = markNamedPart(makeBonePivot(`eyestalk_${side}_pivot`, headOffset, stalkRoot, {
            role: 'eyestalk_sway', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-35, 35], y: [-25, 25], z: [-35, 35] }
        }));
        const stalkPts = [
            [0, 0, 0],
            [sgn * 0.045 * S, L.stalkLen * 0.52, 0.038 * S],
            [sgn * 0.088 * S, L.stalkLen, 0.068 * S]
        ];
        const stalkRes = makeSkinnedTube(`eyestalk_${side}`, stalkPts, [0.028 * S, 0.022 * S, 0.025 * S], matSkin, {
            boneCount: 2, bonePrefix: `eyestalk_${side}`, parent: stalkPivot, tubularSeg: 12, radialSeg: 8
        });
        for (const b of stalkRes.bones) {
            registerJoint(b, { role: 'eyestalk_flex', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 25], z: [-25, 25] } });
        }

        const bulbGroup = makeGroup(`eyestalk_bulb_${side}`);
        bulbGroup.position.set(...stalkRes.tipLocalPos);
        stalkRes.tipBone.add(bulbGroup);

        const cupGeo = makeSmoothBlob(L.rEye * 1.12, { wSeg: 10, hSeg: 8, scaleX: 1.0, scaleY: 1.0, scaleZ: 1.08 });
        const cupMesh = makeMesh(`eye_cup_${side}`, cupGeo, matSkin);
        cupMesh.position.set(0, 0, -0.008 * S);
        bulbGroup.add(cupMesh);
        cupGeo.dispose();

        const eyeBuilt = buildStylizedEye(`snail_eye_${side}`, {
            radius: L.rEye, irisColor: pal.iris, scleraColor: '#FFFDF8',
            pupilShape: 'round', highlightStyle: 'anime_dual', showLash: false, showEyelid: true,
            eyelidColor: pal.skin, skinMat: matSkin
        });
        eyeBuilt.group.position.set(0, 0.004 * S, L.rEye * 0.28);
        bulbGroup.add(eyeBuilt.group);

        const tentRoot = evalCreatureHeadPoint(headSpec, 0.76, sgn * 112, -0.012 * S);
        const tentPts = [
            tentRoot,
            [tentRoot[0] + sgn * 0.048 * S, tentRoot[1] - 0.032 * S, tentRoot[2] + 0.078 * S],
            [tentRoot[0] + sgn * 0.072 * S, tentRoot[1] - 0.056 * S, tentRoot[2] + 0.145 * S]
        ];
        const tentGeo = makeTaperedTube(tentPts, [0.020 * S, 0.015 * S, 0.010 * S], 10, 7);
        headOffset.add(makeMesh(`snail_tentacle_${side}`, tentGeo, matSkin));
        tentGeo.dispose();
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matSkin, {
        scale: S, style: 'terrestrial', name: 'snail_tail', zAttach: -L.halfL * 0.78,
        points: [[0, 0, 0], [0, -0.035 * S, -L.tailLen * 0.52], [0, -0.055 * S, -L.tailLen]],
        radii: [0.135 * S, 0.082 * S, 0.024 * S], boneCount: 3, bonePrefix: 'tail', tubularSeg: 14, radialSeg: 10
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_undulate', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-15, 20], y: [-30, 30] } });
    }

    const shellPivot = markNamedPart(makeBonePivot('shell_pivot', bodyPivot, [0, sShell.topY - 0.05 * S, L.shellZ], {
        role: 'shell_sway', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'z'],
        limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    const spiralPts = [];
    const spiralRadii = [];
    const bandPts = [];
    const bandRadii = [];
    const turns = 2.35;
    const sampleCount = 34;
    const spiralCenterY = 0.34 * S * shellScale;
    const spiralCenterZ = -0.05 * S * shellScale;
    for (let i = 0; i <= sampleCount; i++) {
        const t = i / sampleCount;
        const theta = t * turns * Math.PI * 2 - 0.62;
        const decay = Math.pow(0.26, t);
        const rOrbit = L.shellR * decay;
        const rTube = Math.max(0.024 * S, L.rShellTube * Math.pow(0.23, t));
        const px = 0.03 * S * shellScale - t * 0.25 * S * shellScale;
        const py = spiralCenterY + Math.sin(theta) * rOrbit;
        const pz = spiralCenterZ + Math.cos(theta) * rOrbit;
        spiralPts.push([px, py, pz]);
        spiralRadii.push(rTube);
        if (i <= 22) {
            const bandOut = rTube * 0.94;
            bandPts.push([px + 0.012 * S, py + Math.sin(theta) * bandOut, pz + Math.cos(theta) * bandOut]);
            bandRadii.push(Math.max(0.012 * S, rTube * 0.16));
        }
    }
    const shellGeo = makeTaperedTube(spiralPts, spiralRadii, 42, 14);
    const shellMesh = markNamedPart(makeMesh('snail_spiral_shell', shellGeo, matShell));
    shellPivot.add(shellMesh);
    shellGeo.dispose();

    const bandGeo = makeTaperedTube(bandPts, bandRadii, 28, 8);
    shellPivot.add(markNamedPart(makeMesh('snail_shell_spiral_band', bandGeo, matShellTrim)));
    bandGeo.dispose();

    const p0 = spiralPts[0];
    const lipPts = [];
    const rLipLoop = L.rShellTube * 0.98;
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        lipPts.push([
            p0[0] + Math.cos(a) * rLipLoop * 0.96,
            p0[1] + Math.sin(a) * rLipLoop * 0.72 + 0.015 * S,
            p0[2] + Math.sin(a) * rLipLoop * 0.65 + 0.025 * S
        ]);
    }
    const lipGeo = makeTaperedTube(lipPts, 0.032 * S * shellScale, 18, 8, { closed: true });
    shellPivot.add(markNamedPart(makeMesh('snail_shell_aperture_lip', lipGeo, matShellTrim)));
    lipGeo.dispose();

    const apexPt = spiralPts[spiralPts.length - 1];
    const apexGeo = makeSmoothBlob(0.044 * S * shellScale, { wSeg: 8, hSeg: 6, scaleX: 1.35, scaleY: 0.95, scaleZ: 0.95 });
    const apexMesh = makeMesh('snail_shell_apex', apexGeo, matShellTrim);
    apexMesh.position.set(apexPt[0] - 0.016 * S, apexPt[1], apexPt[2]);
    shellPivot.add(apexMesh);
    apexGeo.dispose();

    for (let r = 1; r <= 7; r++) {
        const idx = r * 2;
        const cPt = spiralPts[idx];
        const rTubeAt = spiralRadii[idx];
        const t = idx / sampleCount;
        const theta = t * turns * Math.PI * 2 - 0.62;
        const dirY = Math.sin(theta);
        const dirZ = Math.cos(theta);
        const ribPts = [];
        for (let k = -3; k <= 3; k++) {
            const ang = (k / 3) * 1.35;
            const outR = rTubeAt * 0.98;
            ribPts.push([
                cPt[0] + Math.sin(ang) * outR * 0.92,
                cPt[1] + Math.cos(ang) * dirY * outR,
                cPt[2] + Math.cos(ang) * dirZ * outR
            ]);
        }
        const ribGeo = makeTaperedTube(ribPts, 0.014 * S * shellScale, 8, 6);
        shellPivot.add(makeMesh(`snail_shell_rib_${r}`, ribGeo, matShellTrim));
        ribGeo.dispose();
    }

    const medGeo = makeLatheProfile([[0, -0.014 * S], [0.095 * S, -0.014 * S], [0.102 * S, 0], [0.092 * S, 0.014 * S], [0, 0.014 * S]], 16);
    const medMesh = markNamedPart(makeMesh('snail_shell_medallion', medGeo, matBrass));
    medMesh.position.set(L.rShellTube * 0.96, spiralCenterY + 0.02 * S * shellScale, spiralCenterZ + 0.04 * S * shellScale);
    medMesh.rotation.set(0, 0, -Math.PI * 0.5);
    shellPivot.add(medMesh);
    medGeo.dispose();
    mountSurfaceDecal('snail_crest_decal', medMesh, matCrestDecal, [0.165 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    if (harnessTier >= 1) {
        const saddlePadGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.17 * S, L.saddleZ + 0.17 * S, {
            thickness: 0.022 * S, clearance: 0.008 * S, spanAngleDeg: 112
        });
        bodyPivot.add(markNamedPart(makeMesh('snail_saddle_pad', saddlePadGeo, matLeather)));
        saddlePadGeo.dispose();

        const blanketGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.20 * S, L.saddleZ + 0.20 * S, {
            thickness: 0.014 * S, clearance: 0.002 * S, spanAngleDeg: 126
        });
        bodyPivot.add(makeMesh('snail_saddle_blanket', blanketGeo, matCloth));
        blanketGeo.dispose();

        const pommelPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.145 * S, 0, 0.042 * S);
        const pommelGeo = makeRoundedBox(0.24 * S, 0.075 * S, 0.055 * S, 0.022 * S, 2, 2.3);
        const pommel = makeMesh('snail_saddle_pommel', pommelGeo, matLeather);
        pommel.position.set(...pommelPt);
        pommel.rotation.x = 0.22;
        bodyPivot.add(pommel);
        pommelGeo.dispose();

        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.145 * S, 0, 0.052 * S);
        const cantleGeo = makeRoundedBox(0.28 * S, 0.095 * S, 0.062 * S, 0.025 * S, 2, 2.3);
        const cantle = makeMesh('snail_saddle_cantle', cantleGeo, matLeather);
        cantle.position.set(...cantlePt);
        cantle.rotation.x = -0.26;
        bodyPivot.add(cantle);
        cantleGeo.dispose();

        const trimStudGeo = makeSmoothBlob(0.016 * S, { wSeg: 6, hSeg: 5 });
        for (const sgn of [-1, 1]) {
            const stud = makeMesh(`saddle_stud_${sgn > 0 ? 'l' : 'r'}`, trimStudGeo, matBrass);
            stud.position.set(sgn * 0.095 * S, pommelPt[1] + 0.022 * S, pommelPt[2] + 0.018 * S);
            bodyPivot.add(stud);
        }
        trimStudGeo.dispose();

        const bridleRingGeo = makeLatheProfile([[0, -0.008 * S], [0.024 * S, -0.008 * S], [0.024 * S, 0.008 * S], [0, 0.008 * S]], 10);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const ring = makeMesh(`bridle_ring_${side}`, bridleRingGeo, matBrass);
            ring.position.set(sgn * 0.115 * S, -0.02 * S, L.headLen * 0.44);
            ring.rotation.z = Math.PI * 0.5;
            headOffset.add(ring);
        }
        bridleRingGeo.dispose();
    }

    if (harnessTier >= 2) {
        buildSaddleBedroll('snail_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matBrass }, {
            scale: S, zCenter: L.saddleZ - 0.02 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        const bagFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.02 * S, 1.18, 0.036 * S);
        const bagGeo = makeRoundedBox(0.11 * S, 0.15 * S, 0.20 * S, 0.024 * S, 2, 2.3);
        const bagMesh = markNamedPart(makeMesh('snail_saddlebag_l', bagGeo, matLeather));
        bagMesh.position.set(...bagFrame.pos);
        bagMesh.rotation.set(...bagFrame.rotLongitudinal);
        bodyPivot.add(bagMesh);
        bagGeo.dispose();

        const claspGeo = makeRoundedBox(0.028 * S, 0.038 * S, 0.038 * S, 0.006 * S, 1, 2.4);
        const clasp = makeMesh('saddlebag_clasp_l', claspGeo, matBrass);
        clasp.position.set(bagFrame.pos[0] + 0.052 * S, bagFrame.pos[1] - 0.01 * S, bagFrame.pos[2]);
        bodyPivot.add(clasp);
        claspGeo.dispose();

        const strapPts = [];
        for (let i = 0; i <= 14; i++) {
            const a = -0.35 + (i / 14) * Math.PI * 1.45;
            const rStrap = L.shellR + L.rShellTube * 0.96;
            strapPts.push([
                0.02 * S * shellScale,
                spiralCenterY + Math.sin(a) * rStrap,
                spiralCenterZ + Math.cos(a) * rStrap
            ]);
        }
        const strapGeo = makeTaperedTube(strapPts, 0.022 * S, 18, 6, { profile: 'strap', aspect: 0.45 });
        shellPivot.add(makeMesh('shell_harness_strap', strapGeo, matLeather));
        strapGeo.dispose();

        const crookBase = [-L.rShellTube * 0.72, spiralCenterY + L.shellR * 0.58, spiralCenterZ + L.shellR * 0.48];
        const crookTip = [-L.rShellTube * 1.28, spiralCenterY + L.shellR * 0.86, spiralCenterZ + L.shellR * 0.86];
        const crookPts = [
            crookBase,
            [-L.rShellTube * 1.05, spiralCenterY + L.shellR * 0.98, spiralCenterZ + L.shellR * 0.70],
            crookTip
        ];
        const crookGeo = makeTaperedTube(crookPts, [0.018 * S, 0.014 * S, 0.012 * S], 12, 6);
        shellPivot.add(markNamedPart(makeMesh('shell_lantern_crook', crookGeo, matBrass)));
        crookGeo.dispose();

        const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', shellPivot, crookTip, {
            role: 'lantern_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 25], z: [-25, 25] }
        }));
        const lCapGeo = makeLatheProfile([[0, 0], [0.068 * S, -0.042 * S], [0.056 * S, -0.052 * S], [0, -0.052 * S]], 12);
        lanternPivot.add(makeMesh('lantern_cap', lCapGeo, matBrass));
        lCapGeo.dispose();

        const lGlassGeo = makeLatheProfile([[0, -0.050 * S], [0.048 * S, -0.054 * S], [0.044 * S, -0.142 * S], [0, -0.146 * S]], 12);
        lanternPivot.add(makeMesh('lantern_glass', lGlassGeo, matGlass, false));
        lGlassGeo.dispose();

        const lCoreGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, scaleY: 1.35 });
        const lCore = markNamedPart(makeMesh('lantern_flame_core', lCoreGeo, matGlow, false));
        lCore.position.set(0, -0.098 * S, 0);
        lanternPivot.add(lCore);
        lCoreGeo.dispose();

        const lBaseGeo = makeLatheProfile([[0, -0.144 * S], [0.058 * S, -0.144 * S], [0.048 * S, -0.168 * S], [0, -0.168 * S]], 12);
        lanternPivot.add(makeMesh('lantern_base', lBaseGeo, matBrass));
        lBaseGeo.dispose();

        const mushSpecs = [
            { pos: [L.rShellTube * 0.84, spiralCenterY + 0.22 * S * shellScale, spiralCenterZ - 0.16 * S * shellScale], rCap: 0.072 * S, tilt: [0.22, 0.1, -0.58] },
            { pos: [L.rShellTube * 0.78, spiralCenterY + 0.12 * S * shellScale, spiralCenterZ - 0.26 * S * shellScale], rCap: 0.052 * S, tilt: [-0.18, 0.2, -0.74] },
            { pos: [L.rShellTube * 0.72, spiralCenterY + 0.30 * S * shellScale, spiralCenterZ - 0.06 * S * shellScale], rCap: 0.044 * S, tilt: [0.35, -0.15, -0.44] }
        ];
        for (let i = 0; i < mushSpecs.length; i++) {
            const ms = mushSpecs[i];
            const mg = makeGroup(`shell_mushroom_${i}`);
            mg.position.set(...ms.pos);
            mg.rotation.set(ms.tilt[0] + (rand() - 0.5) * 0.08, ms.tilt[1], ms.tilt[2]);
            const stemGeo = makeLatheProfile([[0, -0.025 * S], [ms.rCap * 0.26, -0.025 * S], [ms.rCap * 0.18, ms.rCap * 0.95], [0, ms.rCap * 0.95]], 8);
            mg.add(makeMesh(`mushroom_stem_${i}`, stemGeo, matSole));
            stemGeo.dispose();
            const capGeo = makeLatheProfile([
                [0, ms.rCap * 0.78], [ms.rCap * 0.95, ms.rCap * 0.80],
                [ms.rCap * 1.02, ms.rCap * 0.96], [ms.rCap * 0.65, ms.rCap * 1.32], [0, ms.rCap * 1.42]
            ], 12);
            mg.add(makeMesh(`mushroom_cap_${i}`, capGeo, matGlow));
            capGeo.dispose();
            shellPivot.add(mg);
        }
    }

    if (harnessTier >= 3) {
        const crownY = spiralCenterY + L.shellR + L.rShellTube * 0.86;
        const deckGeo = makeRoundedBox(0.36 * S * shellScale, 0.048 * S, 0.42 * S * shellScale, 0.014 * S, 2, 2.3);
        const deck = markNamedPart(makeMesh('caravan_crown_deck', deckGeo, matLeather));
        deck.position.set(0.01 * S, crownY, spiralCenterZ);
        shellPivot.add(deck);
        deckGeo.dispose();

        const postH = 0.28 * S * shellScale;
        const postX = 0.145 * S * shellScale;
        const postZ = 0.165 * S * shellScale;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `canopy_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [0.01 * S + sx * postX, crownY, spiralCenterZ + sz * postZ],
                    [0.01 * S + sx * postX, crownY + postH, spiralCenterZ + sz * postZ],
                    0.015 * S, matBrass, { embed: 0.015 * S, radialSeg: 8, parent: shellPivot }
                );
            }
        }

        const canopyGeo = makeSubdividedSheet(0.42 * S * shellScale, 0.48 * S * shellScale, 0.016 * S, {
            segX: 8, segY: 6, wrapCurvX: 1.6, pleatAmp: 0.008 * S, pleatCount: 4, centered: true
        });
        const canopy = markNamedPart(makeMesh('caravan_cloth_canopy', canopyGeo, matCloth));
        canopy.position.set(0.01 * S, crownY + postH + 0.025 * S, spiralCenterZ);
        canopy.rotation.x = Math.PI * 0.5;
        shellPivot.add(canopy);
        canopyGeo.dispose();

        const finialGeo = makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, scaleY: 1.45 });
        const finial = makeMesh('caravan_crown_finial', finialGeo, matBrass);
        finial.position.set(0.01 * S, crownY + postH + 0.08 * S, spiralCenterZ);
        shellPivot.add(finial);
        finialGeo.dispose();

        const pannierGeo = makeRoundedBox(0.14 * S, 0.18 * S, 0.24 * S, 0.024 * S, 2, 2.3);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const pan = makeMesh(`caravan_pannier_${side}`, pannierGeo, matLeather);
            pan.position.set(sgn * (L.rShellTube * 0.98 + 0.06 * S), spiralCenterY + 0.14 * S * shellScale, spiralCenterZ - 0.14 * S * shellScale);
            pan.rotation.z = -sgn * 0.18;
            shellPivot.add(pan);
        }
        pannierGeo.dispose();
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, harnessTier >= 1 ? 0.036 * S : 0.012 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sSaddle.rx + 0.018 * S), sSaddle.cy + 0.04 * S, L.saddleZ + 0.04 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        if (harnessTier >= 1) {
            const strapGeo = makeRoundedBox(0.018 * S, L.stirrupDrop * 0.72, 0.028 * S, 0.005 * S, 1, 2.5);
            const stStrap = makeMesh(`stirrup_strap_${side}`, strapGeo, matLeather);
            stStrap.position.set(0, -L.stirrupDrop * 0.36, 0);
            stPivot.add(stStrap);
            strapGeo.dispose();

            const ironGeo = makeRoundedBox(0.026 * S, 0.085 * S, 0.075 * S, 0.010 * S, 1, 2.6);
            const iron = makeMesh(`stirrup_iron_${side}`, ironGeo, matBrass);
            iron.position.set(0, -L.stirrupDrop * 0.82, 0);
            stPivot.add(iron);
            ironGeo.dispose();
        }
        addSocket(`stirrup_${side}`, stPivot, [0, -L.stirrupDrop, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.115 * S, -0.02 * S, L.headLen * 0.48], [0, 0, 0], { accepts: ['reins_anchor'] });
    }

    addSocket('head_top', headOffset, [0, 0.12 * S, L.headLen * 0.32], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.05 * S, L.headLen * 0.78], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('saddlebag_l', bodyPivot, [sSaddle.rx + 0.05 * S, sSaddle.cy + 0.02 * S, L.saddleZ - 0.04 * S], [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(torsoMesh, { name: 'col_snail_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(shellMesh, { name: 'col_snail_shell', type: 'sphere', parentNode: shellPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            tailLength: Number(L.tailLen.toFixed(4)),
            saddleStraddleWidth: Number((sSaddle.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number(L.stirrupDrop.toFixed(4))
        }
    });
}