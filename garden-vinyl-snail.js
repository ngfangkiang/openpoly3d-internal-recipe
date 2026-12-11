// Asset: garden_vinyl_snail | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Vinyl-chibi garden gastropod with helicospiral ribbed shell, skinned eyestalks & shell flora

export const meta = {
    id: 'garden_vinyl_snail',
    name: 'Garden Vinyl Snail',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'bioluminescent_accent'],
    sceneTags: ['snail', 'gastropod', 'garden', 'insect', 'micro', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'garden_amber', options: ['garden_amber', 'moss_jade', 'lavender_dew'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shellSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        shellFlora: { type: 'select', group: 'structure', default: 'clover_sprout', options: ['clover_sprout', 'glow_mushroom', 'none'] },
        hasShellRibs: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Amber Garden Snail',
            values: { colorway: 'garden_amber', accentColor: '', shellSize: 1.0, shellFlora: 'clover_sprout', hasShellRibs: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Baby Pebble Snail',
            values: { colorway: 'garden_amber', accentColor: '', shellSize: 0.85, shellFlora: 'none', hasShellRibs: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Elder Shroom Snail',
            values: { colorway: 'moss_jade', accentColor: '', shellSize: 1.2, shellFlora: 'glow_mushroom', hasShellRibs: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Moonlight Spore Snail',
            values: { colorway: 'lavender_dew', accentColor: '#00E5FF', shellSize: 1.05, shellFlora: 'glow_mushroom', hasShellRibs: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Smooth Jade Snail',
            values: { colorway: 'moss_jade', accentColor: '#FF9E2C', shellSize: 0.92, shellFlora: 'clover_sprout', hasShellRibs: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['mossy_garden_toadstool', 'dewdrop_ladybug', 'fern_leaf_cluster', 'wooden_garden_stepping_stone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeCurvedPatch,
        makeSkinnedTube, makeTaperedTube, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
        snapToSurface, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['garden_amber', 'moss_jade', 'lavender_dew'], 'garden_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shellSize = clamp(options.shellSize, 0.82, 1.22, 1.0);
    const shellFlora = pick(options.shellFlora, ['clover_sprout', 'glow_mushroom', 'none'], 'clover_sprout');
    const hasShellRibs = options.hasShellRibs !== undefined ? Boolean(options.hasShellRibs) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, shellSize, shellFlora, hasShellRibs, nightMode, scale: S });

    const PALETTES = {
        garden_amber: {
            shell: '#C97B3A', band: '#7A3E1D', lip: '#F3DFC1',
            body: '#F2CFA8', sole: '#FFF4E2', flora: '#56A846',
            stem: '#7B5434', glow: '#FF9E2C'
        },
        moss_jade: {
            shell: '#4B8E68', band: '#2B5B45', lip: '#E5F0DC',
            body: '#E8D5B7', sole: '#FAF3E6', flora: '#6EC259',
            stem: '#6E4F35', glow: '#7BFF9C'
        },
        lavender_dew: {
            shell: '#8B72BE', band: '#533E82', lip: '#EDE6FA',
            body: '#F4D5D0', sole: '#FFF3F0', flora: '#D86C9E',
            stem: '#6D547A', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.garden_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        shS: S * shellSize,
        bodyLen: 0.34 * S,
        halfL: 0.17 * S,
        footRx: 0.072 * S,
        footRy: 0.056 * S,
        bodyY: 0.058 * S,
        headLen: 0.105 * S,
        craniumW: 0.096 * S,
        craniumH: 0.088 * S,
        stalkLen: 0.092 * S,
        feelerLen: 0.044 * S,
        shellZ: -0.025 * S,
        coilCy: 0.122 * S * shellSize,
        coilCz: -0.022 * S * shellSize,
        shellTurns: 2.55,
        rShellMin: 0.010 * S * shellSize,
        rShellMax: 0.068 * S * shellSize,
        rSpiralMin: 0.008 * S * shellSize,
        rSpiralMax: 0.106 * S * shellSize,
        spireX: -0.068 * S * shellSize
    });

    const matShell = makeMat('mat_snail_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.36, metalness: 0.04,
        clearcoat: 0.35, clearcoatRoughness: 0.22, aoShadowTint: 'warm_peach'
    });
    const matBand = makeMat('mat_snail_band', 'secondary_trim', {
        color: pal.band, roughness: 0.44, metalness: 0.04, aoShadowTint: 'warm_peach'
    });
    const matLip = makeMat('mat_snail_lip', 'stone_mineral', {
        color: pal.lip, roughness: 0.58, metalness: 0.02, microKind: 'horn_bone'
    });
    const matBody = makeMat('mat_snail_body', 'organic_skin', {
        color: pal.body, roughness: 0.46, metalness: 0.02,
        microKind: 'hide_wrinkle', aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matSole = makeMat('mat_snail_sole', 'organic_skin', {
        color: pal.sole, roughness: 0.54, metalness: 0.02,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matBlush = makeMat('mat_snail_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.50, metalness: 0.0
    });
    const matEye = makeMat('mat_snail_eye', 'glass_clear', {
        color: '#181C24', roughness: 0.08, metalness: 0.12
    });
    const matCatchlight = makeMat('mat_snail_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matDew = makeMat('mat_snail_dew', 'glass_clear', {
        color: '#C6F1FF', roughness: 0.08, metalness: 0.10,
        transparent: true, opacity: 0.78, depthWrite: false
    });
    const matFlora = makeMat('mat_snail_flora', 'cloth_accent', {
        color: pal.flora, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matStem = makeMat('mat_snail_stem', 'wood_natural', {
        color: pal.stem, roughness: 0.80, metalness: 0.02, microKind: 'bark'
    });
    const matGlow = makeMat('mat_snail_glow', 'emissive_core', {
        color: glowHex, roughness: 0.24, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.garden_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_snail_shell) matByName.mat_snail_shell.color.set(p.shell);
        if (matByName.mat_snail_band) matByName.mat_snail_band.color.set(p.band);
        if (matByName.mat_snail_lip) matByName.mat_snail_lip.color.set(p.lip);
        if (matByName.mat_snail_body) matByName.mat_snail_body.color.set(p.body);
        if (matByName.mat_snail_sole) matByName.mat_snail_sole.color.set(p.sole);
        if (matByName.mat_snail_flora) matByName.mat_snail_flora.color.set(p.flora);
        if (matByName.mat_snail_stem) matByName.mat_snail_stem.color.set(p.stem);
        if (matByName.mat_snail_glow) {
            matByName.mat_snail_glow.color.set(g);
            setDayEmissive(matByName.mat_snail_glow, g, 0.14);
            setNightEmissive(matByName.mat_snail_glow, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.bodyY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 12], y: [-28, 28], z: [-10, 10] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.footRx, L.footRy, 0.94, 0.84, 0.010 * S, {
        dorsalRidge: 0.04, sternalKeel: 0, bellyFlat: 0.28
    });
    const torsoMesh = markNamedPart(makeMesh('snail_body_torso', torsoSpec.makeTorsoGeo(), matBody));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const soleGeo = makeCurvedPatch(sMid.rx * 1.48, L.bodyLen * 0.78, 0.008 * S, 1 / (sMid.rx * 1.15), 0, { oval: 0.90, segX: 6, segY: 4 });
    const soleMesh = makeMesh('snail_ventral_sole', soleGeo, matSole);
    soleMesh.rotation.x = Math.PI * 0.5;
    soleMesh.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(soleMesh);
    soleGeo.dispose();

    const skirtPts = [];
    const skirtN = 20;
    for (let i = 0; i < skirtN; i++) {
        const a = (i / skirtN) * Math.PI * 2;
        const zP = Math.cos(a) * L.halfL * 0.88;
        const sP = torsoSpec.evalAtZ(zP);
        const wave = Math.sin(a * 6) * 0.004 * S;
        skirtPts.push([Math.sin(a) * (sP.rx * 1.04 + wave), sP.botY + 0.009 * S, zP]);
    }
    const skirtGeo = makeTaperedTube(skirtPts, 0.011 * S, 24, 8, { closed: true, profile: 'ribbon', aspect: 0.55 });
    bodyPivot.add(makeMesh('snail_pedal_skirt', skirtGeo, matSole));
    skirtGeo.dispose();

    const ridgeGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.75, scaleY: 0.55, scaleZ: 1.85 });
    for (let i = 0; i < 4; i++) {
        const zR = -L.halfL * (0.42 + i * 0.13);
        const sR = torsoSpec.evalAtZ(zR);
        const ridge = makeMesh(`snail_dorsal_ridge_${i}`, ridgeGeo, matSole);
        ridge.position.set(0, sR.topY - 0.003 * S, zR);
        bodyPivot.add(ridge);
    }
    ridgeGeo.dispose();

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S, style: 'terrestrial', zAttach: -L.halfL * 0.78,
        length: 0.12 * S, droopY: -0.022 * S, rBase: 0.032 * S, rMid: 0.020 * S, rTip: 0.007 * S,
        boneCount: 3, bonePrefix: 'tail', pivotName: 'tail_pivot', name: 'snail_tail',
        limitsDeg: { x: [-15, 20], y: [-35, 35] }
    });
    if (tailRes && tailRes.bones) {
        for (const b of tailRes.bones) {
            registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-15, 20], y: [-35, 35] } });
        }
    }

    const neck = buildCreatureNeck(torsoSpec, bodyPivot, matBody, {
        scale: S, zNeck: L.halfL * 0.76, embedChest: 0.026 * S, embedHead: 0.018 * S,
        neckH: 0.072 * S, neckFwd: 0.048 * S,
        rBase: 0.040 * S, rMid: 0.034 * S, rTip: 0.030 * S,
        craniumW: L.craniumW, craniumH: L.craniumH, boneCount: 3,
        name: 'snail_neck', pivotName: 'neck_pivot', bonePrefix: 'neck',
        limitsDeg: { x: [-22, 24], y: [-32, 32], z: [-14, 14] }
    });

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neck ? neck.tipBone : bodyPivot, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 24], y: [-40, 40], z: [-18, 18] }
    }));

    const headSpec = {
        headProfile: 'gastropod_soft', headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        snoutW: L.craniumW * 0.74, snoutH: L.craniumH * 0.64, snoutDrop: 0.008 * S
    };
    const headGeo = makeCreatureHeadLoft(headSpec);
    const headMesh = markNamedPart(makeMesh('snail_head', headGeo, matBody));
    headPivot.add(headMesh);
    headGeo.dispose();

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matBody, primary: matBody, trim: matSole
    }, {
        archetypeRole: 'gastropod_soft', skipEyes: true, skipNose: true, hasArticulatedJaw: false, attachCorrectives: false
    });

    const blushGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.70, scaleZ: 0.35 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`snail_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 42, elevationDeg: -16, normalOffset: -0.001 * S });
    }
    blushGeo.dispose();

    const smilePts = [[-0.012 * S, 0.003 * S, 0], [0, -0.003 * S, 0.003 * S], [0.012 * S, 0.003 * S, 0]];
    const smileGeo = makeTaperedTube(smilePts, 0.0024 * S, 8, 6);
    const smileMesh = makeMesh('snail_smile', smileGeo, matBand, false);
    snapToSurface(smileMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -22, normalOffset: 0.001 * S });
    smileGeo.dispose();

    const rBulb = 0.016 * S;
    const rEye = 0.0105 * S;
    const bulbGeo = makeSmoothBlob(rBulb, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.0, scaleY: 1.05, scaleZ: 1.0 });
    const eyeGeo = new THREE.SphereGeometry(rEye, 10, 8);
    eyeGeo.scale(0.95, 1.0, 0.62);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.28, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.14, 6, 6);
    const ringGeo = new THREE.TorusGeometry(0.0095 * S, 0.0026 * S, 6, 12);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stalkPivot = markNamedPart(makeBonePivot(`eyestalk_${side}_pivot`, headPivot, [sgn * 0.022 * S, 0.028 * S, 0.036 * S], {
            role: 'antenna_sway', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-35, 35], y: [-25, 25], z: [-30, 30] }
        }));
        const stalkPts = [
            [0, -0.008 * S, -0.004 * S],
            [sgn * 0.016 * S, L.stalkLen * 0.52, 0.014 * S],
            [sgn * 0.028 * S, L.stalkLen, 0.022 * S]
        ];
        const stalkRig = makeSkinnedTube(`eyestalk_${side}`, stalkPts, [0.0095 * S, 0.0075 * S, 0.0082 * S], matBody, {
            boneCount: 2, bonePrefix: `eyestalk_${side}`, parent: stalkPivot, tubularSeg: 10, radialSeg: 8
        });
        for (const b of stalkRig.bones) {
            registerJoint(b, { role: 'antenna_sway', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-28, 28], z: [-24, 24] } });
        }

        const bulb = makeMesh(`eyestalk_bulb_${side}`, bulbGeo, matBody);
        bulb.position.set(0, 0.004 * S, 0);
        stalkRig.tipBone.add(bulb);

        const stalkRing = makeMesh(`eyestalk_ring_${side}`, ringGeo, matGlow, false);
        stalkRing.rotation.x = Math.PI * 0.45;
        stalkRing.position.set(0, -0.010 * S, -0.002 * S);
        stalkRig.tipBone.add(stalkRing);

        const eyeM = makeMesh(`snail_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        eyeM.position.set(0, 0.005 * S, rBulb * 0.72);
        const clA = makeMesh(`snail_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.46);
        const clB = makeMesh(`snail_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.22, -rEye * 0.20, rEye * 0.46);
        eyeM.add(clA, clB);
        stalkRig.tipBone.add(eyeM);
    }
    bulbGeo.dispose(); eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose(); ringGeo.dispose();

    const feelerTipGeo = makeSmoothBlob(0.0068 * S, { wSeg: 8, hSeg: 6, amp: 0.02 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const feelerPivot = makeBonePivot(`feeler_${side}_pivot`, headPivot, [sgn * 0.020 * S, -0.012 * S, 0.052 * S], {
            role: 'antenna_sway', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-25, 25], y: [-25, 25] }
        });
        const fPts = [
            [0, 0, -0.006 * S],
            [sgn * 0.014 * S, -0.008 * S, L.feelerLen * 0.55],
            [sgn * 0.024 * S, -0.016 * S, L.feelerLen]
        ];
        const fGeo = makeTaperedTube(fPts, [0.0068 * S, 0.0052 * S, 0.0044 * S], 8, 6);
        feelerPivot.add(makeMesh(`feeler_${side}`, fGeo, matBody));
        fGeo.dispose();
        const fTip = makeMesh(`feeler_tip_${side}`, feelerTipGeo, matSole);
        fTip.position.set(sgn * 0.024 * S, -0.016 * S, L.feelerLen);
        feelerPivot.add(fTip);
    }
    feelerTipGeo.dispose();

    const sShell = torsoSpec.evalAtZ(L.shellZ);
    const shellPivot = markNamedPart(makeBonePivot('shell_pivot', bodyPivot, [0, sShell.topY - 0.016 * S, L.shellZ], {
        role: 'shell_bob', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 12], y: [-15, 15], z: [-12, 12] }
    }));
    const shellOff = makeBoneOffset(shellPivot, 'shell_tilt_off', [-0.08, 0, -0.09], [0, 0, 0], { isPreview: false });

    const evalSpiral = (t) => {
        const ang = (t - 1) * L.shellTurns * Math.PI * 2 - Math.PI * 0.52;
        const rRad = L.rShellMin + (L.rShellMax - L.rShellMin) * Math.pow(t, 1.52);
        const R = L.rSpiralMin + (L.rSpiralMax - L.rSpiralMin) * Math.pow(t, 1.40);
        const x = L.spireX * Math.pow(1 - t, 1.15);
        const y = L.coilCy + R * Math.sin(ang);
        const z = L.coilCz + R * Math.cos(ang);
        return { pos: [x, y, z], ang, rRad, R };
    };

    const shellPts = [];
    const shellRadii = [];
    const bandPts = [];
    const bandRadii = [];
    const samples = 44;
    for (let i = 0; i <= samples; i++) {
        const t = i / samples;
        const sp = evalSpiral(t);
        shellPts.push(sp.pos);
        shellRadii.push(sp.rRad);
        if (t >= 0.34) {
            const outY = sp.pos[1] + Math.sin(sp.ang) * (sp.rRad * 0.90);
            const outZ = sp.pos[2] + Math.cos(sp.ang) * (sp.rRad * 0.90);
            bandPts.push([sp.pos[0] + 0.006 * L.shS, outY, outZ]);
            bandRadii.push(sp.rRad * 0.24);
        }
    }

    const shellGeo = makeTaperedTube(shellPts, shellRadii, 42, 14, { capEnds: true });
    const shellMesh = markNamedPart(makeMesh('shell_spiral_main', shellGeo, matShell));
    shellOff.add(shellMesh);
    shellGeo.dispose();

    const bandGeo = makeTaperedTube(bandPts, bandRadii, 32, 8, { profile: 'ribbon', aspect: 0.45 });
    shellOff.add(makeMesh('shell_band_stripe', bandGeo, matBand));
    bandGeo.dispose();

    const spEnd = evalSpiral(1.0);
    const lipPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        lipPts.push([
            spEnd.pos[0] + Math.cos(a) * (L.rShellMax * 1.03),
            spEnd.pos[1] + Math.sin(a) * (L.rShellMax * 1.03),
            spEnd.pos[2] + 0.008 * L.shS
        ]);
    }
    const lipGeo = makeTaperedTube(lipPts, 0.013 * L.shS, 18, 8, { closed: true });
    shellOff.add(makeMesh('shell_peristome_lip', lipGeo, matLip));
    lipGeo.dispose();

    const collarPts = [];
    for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        collarPts.push([
            spEnd.pos[0] + Math.cos(a) * (L.rShellMax * 0.86),
            spEnd.pos[1] + Math.sin(a) * (L.rShellMax * 0.86) - 0.008 * L.shS,
            spEnd.pos[2] + 0.018 * L.shS
        ]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.012 * L.shS, 16, 8, { closed: true });
    shellOff.add(makeMesh('shell_mantle_collar', collarGeo, matSole));
    collarGeo.dispose();

    const spApex = evalSpiral(0.0);
    const apexGeo = makeSmoothBlob(0.016 * L.shS, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 1.25, scaleY: 1.0, scaleZ: 1.0 });
    const apexMesh = makeMesh('shell_apex_spire', apexGeo, matLip);
    apexMesh.position.set(spApex.pos[0] - 0.004 * L.shS, spApex.pos[1], spApex.pos[2]);
    shellOff.add(apexMesh);
    apexGeo.dispose();

    const umbGeo = makeSmoothBlob(0.024 * L.shS, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.65, scaleY: 1.0, scaleZ: 1.0 });
    const umbMesh = makeMesh('shell_umbilicus_cap', umbGeo, matBand);
    umbMesh.position.set(0.044 * L.shS, L.coilCy, L.coilCz);
    shellOff.add(umbMesh);
    umbGeo.dispose();

    if (hasShellRibs) {
        for (let i = 0; i < 6; i++) {
            const tRib = 0.60 + i * 0.062;
            const p0 = evalSpiral(tRib - 0.006);
            const p1 = evalSpiral(tRib + 0.006);
            const spR = evalSpiral(tRib);
            const tVec = new THREE.Vector3(p1.pos[0] - p0.pos[0], p1.pos[1] - p0.pos[1], p1.pos[2] - p0.pos[2]).normalize();
            const nVec = new THREE.Vector3(0, Math.sin(spR.ang), Math.cos(spR.ang)).normalize();
            const bVec = new THREE.Vector3().crossVectors(tVec, nVec).normalize();
            nVec.crossVectors(bVec, tVec).normalize();

            const ribPts = [];
            const rRing = spR.rRad * 0.99;
            for (let k = 0; k < 12; k++) {
                const a = (k / 12) * Math.PI * 2;
                const ca = Math.cos(a) * rRing;
                const sa = Math.sin(a) * rRing;
                ribPts.push([
                    spR.pos[0] + nVec.x * ca + bVec.x * sa,
                    spR.pos[1] + nVec.y * ca + bVec.y * sa,
                    spR.pos[2] + nVec.z * ca + bVec.z * sa
                ]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.0052 * L.shS, 14, 6, { closed: true });
            shellOff.add(makeMesh(`shell_growth_rib_${i}`, ribGeo, i % 2 === 0 ? matLip : matGlow));
            ribGeo.dispose();
        }
    }

    const spFlora = evalSpiral(0.81);
    const floraBasePos = [
        spFlora.pos[0] + 0.020 * L.shS,
        spFlora.pos[1] + Math.sin(spFlora.ang) * (spFlora.rRad - 0.006 * L.shS),
        spFlora.pos[2] + Math.cos(spFlora.ang) * (spFlora.rRad - 0.006 * L.shS)
    ];

    if (shellFlora === 'clover_sprout') {
        const stemPts = [
            floraBasePos,
            [floraBasePos[0] + 0.010 * S, floraBasePos[1] + 0.036 * S, floraBasePos[2] + 0.006 * S],
            [floraBasePos[0] + 0.018 * S, floraBasePos[1] + 0.068 * S, floraBasePos[2] + 0.010 * S]
        ];
        const stemGeo = makeTaperedTube(stemPts, [0.0075 * S, 0.0055 * S, 0.0045 * S], 8, 6);
        shellOff.add(makeMesh('flora_clover_stem', stemGeo, matStem));
        stemGeo.dispose();

        const leafPts = [
            [0, 0], [0.016 * S, 0.012 * S], [0.018 * S, 0.030 * S],
            [0.006 * S, 0.038 * S], [0, 0.031 * S], [-0.006 * S, 0.038 * S],
            [-0.018 * S, 0.030 * S], [-0.016 * S, 0.012 * S]
        ];
        const leafGeo = makeBeveledExtrude(leafPts, 0.006 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.005 * S });
        const topPt = stemPts[2];
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 + 0.35;
            const leaf = makeMesh(`flora_clover_leaf_${i}`, leafGeo, matFlora);
            leaf.position.set(topPt[0], topPt[1] - 0.002 * S, topPt[2]);
            leaf.rotation.set(0.24, ang, 0.14);
            shellOff.add(leaf);
        }
        leafGeo.dispose();

        const dewGeo = makeSmoothBlob(0.009 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.0, scaleY: 0.82, scaleZ: 1.0 });
        const dew = makeMesh('flora_clover_dew', dewGeo, matDew, false);
        dew.position.set(topPt[0] + 0.012 * S, topPt[1] + 0.008 * S, topPt[2] + 0.012 * S);
        shellOff.add(dew);
        dewGeo.dispose();
    } else if (shellFlora === 'glow_mushroom') {
        const mushGroup = new THREE.Group();
        mushGroup.position.set(floraBasePos[0], floraBasePos[1] - 0.004 * S, floraBasePos[2]);
        mushGroup.rotation.set(0.14, 0.25, -0.22);
        shellOff.add(mushGroup);

        const mStemGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.012 * S, 0.020 * S], [0.009 * S, 0.044 * S], [0, 0.046 * S]
        ], 10);
        mushGroup.add(makeMesh('flora_mush_stem', mStemGeo, matSole));
        mStemGeo.dispose();

        const mCapGeo = makeLatheProfile([
            [0, 0.036 * S], [0.036 * S, 0.038 * S], [0.038 * S, 0.048 * S],
            [0.028 * S, 0.064 * S], [0.012 * S, 0.072 * S], [0, 0.074 * S]
        ], 14);
        mushGroup.add(makeMesh('flora_mush_cap', mCapGeo, matFlora));
        mCapGeo.dispose();

        const gillGeo = new THREE.CylinderGeometry(0.030 * S, 0.014 * S, 0.006 * S, 12);
        const gillMesh = makeMesh('flora_mush_gills', gillGeo, matGlow, false);
        gillMesh.position.set(0, 0.037 * S, 0);
        mushGroup.add(gillMesh);
        gillGeo.dispose();

        const spotGeo = makeSmoothBlob(0.0065 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleY: 0.45 });
        const spotCoords = [[0.018 * S, 0.058 * S, 0.014 * S], [-0.020 * S, 0.056 * S, 0.010 * S], [0.004 * S, 0.062 * S, -0.020 * S]];
        for (const [idx, sc] of spotCoords.entries()) {
            const sp = makeMesh(`flora_mush_spot_${idx}`, spotGeo, matGlow, false);
            sp.position.set(sc[0], sc[1], sc[2]);
            mushGroup.add(sp);
        }
        spotGeo.dispose();

        const miniStemGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.006 * S, 0.024 * S], [0, 0.026 * S]], 8);
        const miniStem = makeMesh('flora_mush_mini_stem', miniStemGeo, matSole);
        miniStem.position.set(0.022 * S, -0.004 * S, 0.012 * S);
        miniStem.rotation.z = -0.32;
        mushGroup.add(miniStem);
        miniStemGeo.dispose();

        const miniCapGeo = makeLatheProfile([[0, 0.020 * S], [0.018 * S, 0.022 * S], [0.012 * S, 0.036 * S], [0, 0.038 * S]], 10);
        const miniCap = makeMesh('flora_mush_mini_cap', miniCapGeo, matFlora);
        miniCap.position.set(0.022 * S, -0.004 * S, 0.012 * S);
        miniCap.rotation.z = -0.32;
        mushGroup.add(miniCap);
        miniCapGeo.dispose();
    }

    const spDew = evalSpiral(0.90);
    const sideDewGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.85, scaleY: 0.78, scaleZ: 1.05 });
    const sideDew = makeMesh('shell_shoulder_dew', sideDewGeo, matDew, false);
    sideDew.position.set(
        spDew.pos[0] + 0.030 * L.shS,
        spDew.pos[1] + Math.sin(spDew.ang) * (spDew.rRad * 0.82),
        spDew.pos[2] + Math.cos(spDew.ang) * (spDew.rRad * 0.82)
    );
    shellOff.add(sideDew);
    sideDewGeo.dispose();

    const spCrown = evalSpiral(0.75);
    addSocket('rider_seat', shellPivot, [0, spCrown.pos[1] + spCrown.rRad + 0.006 * L.shS, spCrown.pos[2]], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headPivot, [0, L.craniumH * 0.50, 0.01 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -0.018 * S, L.headLen * 0.62], [0, 0, 0], { accepts: ['vfx_breath'] });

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
            legLength: Number((L.footRy * 0.85).toFixed(4)),
            frontLegLength: Number((L.footRy * 0.85).toFixed(4)),
            rearLegLength: Number((L.footRy * 0.85).toFixed(4)),
            hipHeight: Number(L.bodyY.toFixed(4)),
            axleSpan: Number((L.bodyLen * 0.58).toFixed(4))
        }
    });
}