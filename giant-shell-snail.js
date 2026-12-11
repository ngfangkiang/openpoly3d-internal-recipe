// Asset: giant_shell_snail | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Fantasy giant gastropod mount with logarithmic spiral shell, articulated eyestalks, and tiered expedition saddle.

export const meta = {
    id: 'giant_shell_snail',
    name: 'Giant Shell Snail',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['mount', 'snail', 'gastropod', 'fantasy', 'creature', 'shell'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'forest_amber', options: ['forest_amber', 'coral_reef', 'moonlit_amethyst'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.65, min: 1.45, max: 1.85, step: 0.05 },
        shellScale: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.25, step: 0.05 },
        gearTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forest Expedition Snail', values: { colorway: 'forest_amber', accentColor: '', bodyLength: 1.65, shellScale: 1.05, gearTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Shell Snail', values: { colorway: 'forest_amber', accentColor: '', bodyLength: 1.45, shellScale: 0.85, gearTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Royal Caravan Snail', values: { colorway: 'coral_reef', accentColor: '', bodyLength: 1.85, shellScale: 1.25, gearTier: 3, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Lantern Snail', values: { colorway: 'moonlit_amethyst', accentColor: '#00E5FF', bodyLength: 1.65, shellScale: 1.10, gearTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Coral Courier Snail', values: { colorway: 'coral_reef', accentColor: '#FF9E2C', bodyLength: 1.75, shellScale: 0.95, gearTier: 1, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'wooden_expedition_cart', 'glowing_moss_lantern', 'mushroom_forest_camp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout, rand,
        makeMat, makeMesh, makeGroup, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeCurvedPatch,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
        buildCreatureFacialFeatures, buildCreatureNeck, buildCreatureTail,
        buildStylizedEye, makeConformedSaddlePad, buildSaddleBedroll,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['forest_amber', 'coral_reef', 'moonlit_amethyst'], 'forest_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.45, 1.85, 1.65);
    const shellScale = clamp(options.shellScale, 0.85, 1.25, 1.05);
    const gearTier = clampInt(options.gearTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, shellScale, gearTier, nightMode, scale: S });

    const PALETTES = {
        forest_amber: {
            shell: '#C87A34', shellBand: '#7E4520', body: '#8FA876', belly: '#E9E2C8',
            leather: '#5A3A22', cloth: '#3B6E4C', wood: '#9C6B3F', metal: '#D4A24C',
            iris: '#2B3A2E', glow: '#FF9E2C', moss: '#56A846'
        },
        coral_reef: {
            shell: '#D1604D', shellBand: '#8C3328', body: '#6AA8A2', belly: '#F2ECE0',
            leather: '#6E4726', cloth: '#2F6FD6', wood: '#8B5E3C', metal: '#DFB45E',
            iris: '#1F3B4D', glow: '#00E5FF', moss: '#4BA37B'
        },
        moonlit_amethyst: {
            shell: '#5B4B7A', shellBand: '#372B4F', body: '#9A94B0', belly: '#E4DFEE',
            leather: '#383340', cloth: '#524478', wood: '#5E4B63', metal: '#B8C4D0',
            iris: '#231942', glow: '#00E5FF', moss: '#5C8A78'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.forest_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.34 * S,
        chestRy: 0.22 * S,
        hipY: 0.24 * S,
        saddleZ: bodyLength * 0.24 * S,
        neckH: 0.34 * S,
        neckFwd: 0.26 * S,
        headLen: 0.34 * S,
        craniumW: 0.25 * S,
        craniumH: 0.21 * S,
        shellBaseZ: -bodyLength * 0.08 * S,
        shellBaseY: 0.44 * S,
        rShellMax: 0.54 * S * shellScale,
        rAperture: 0.32 * S * shellScale,
        rEye: 0.044 * S,
        stirrupDrop: 0.24 * S
    });

    const matShell = makeMat('mat_snail_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.34, metalness: 0.06,
        clearcoat: 0.35, clearcoatRoughness: 0.28, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matShellBand = makeMat('mat_snail_shell_band', 'secondary_trim', {
        color: pal.shellBand, roughness: 0.44, metalness: 0.04, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matBody = makeMat('mat_snail_body', 'organic_skin', {
        color: pal.body, roughness: 0.44, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_snail_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.52, metalness: 0.02, aoMode: 'warm'
    });
    const matLeather = makeMat('mat_snail_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_snail_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_snail_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matMetal = makeMat('mat_snail_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matMoss = makeMat('mat_snail_moss', 'stone_mineral', {
        color: pal.moss, roughness: 0.88, metalness: 0.02
    });
    const matGlass = makeMat('mat_snail_glass', 'glass_clear', {
        color: '#DDF4FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.45, depthWrite: false
    });
    const matGlow = makeMat('mat_snail_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalCrestMat = makeCanvasDecal('mat_snail_crest_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.42;
        ctx2d.fillStyle = pal.leather;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = w * 0.06;
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        for (let i = 0; i <= 40; i++) {
            const t = i / 40;
            const ang = t * Math.PI * 3.4;
            const sr = r * 0.12 + r * 0.62 * t;
            const px = cx + Math.cos(ang) * sr;
            const py = cy + Math.sin(ang) * sr;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forest_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_snail_shell) matByName.mat_snail_shell.color.set(p.shell);
        if (matByName.mat_snail_shell_band) matByName.mat_snail_shell_band.color.set(p.shellBand);
        if (matByName.mat_snail_body) matByName.mat_snail_body.color.set(p.body);
        if (matByName.mat_snail_belly) matByName.mat_snail_belly.color.set(p.belly);
        if (matByName.mat_snail_leather) matByName.mat_snail_leather.color.set(p.leather);
        if (matByName.mat_snail_cloth) matByName.mat_snail_cloth.color.set(p.cloth);
        if (matByName.mat_snail_wood) matByName.mat_snail_wood.color.set(p.wood);
        if (matByName.mat_snail_metal) matByName.mat_snail_metal.color.set(p.metal);
        if (matByName.mat_snail_moss) matByName.mat_snail_moss.color.set(p.moss);
        if (matByName.mat_snail_glow) {
            matByName.mat_snail_glow.color.set(g);
            setDayEmissive(matByName.mat_snail_glow, g, 0.25);
            setNightEmissive(matByName.mat_snail_glow, g, 1.55);
        }
    });

    // 1. Root Body Pivot & Sculpted Gastropod Foot
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 12], y: [-28, 28], z: [-10, 10] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.96, 0.92, 0.02 * S, {
        dorsalRidge: 0.03, sternalKeel: 0.0, bellyFlat: 0.42
    });
    const torsoMesh = markNamedPart(makeMesh('snail_torso', torsoSpec.makeTorsoGeo({ tubularSeg: lodSeg(24, 14), radialSeg: lodSeg(18, 12) }), matBody));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.42);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.46);

    // Undulating muscular pedal skirt hugging the ground around the foot perimeter
    const skirtPts = [];
    const skirtRads = [];
    const skirtSteps = 28;
    for (let i = 0; i < skirtSteps; i++) {
        const ang = (i / skirtSteps) * Math.PI * 2;
        const zLocal = Math.cos(ang) * L.halfL * 0.90;
        const sSlice = torsoSpec.evalAtZ(clamp(zLocal, -L.halfL * 0.84, L.halfL * 0.84, 0));
        const wave = Math.sin(ang * 8) * 0.018 * S;
        const xLocal = Math.sin(ang) * (sSlice.rx * 1.04 + wave);
        const yLocal = sSlice.botY + 0.042 * S + Math.cos(ang * 6) * 0.008 * S;
        skirtPts.push([xLocal, yLocal, zLocal]);
        skirtRads.push(0.052 * S + Math.sin(ang * 4) * 0.008 * S);
    }
    const skirtGeo = makeTaperedTube(skirtPts, skirtRads, lodSeg(36, 20), lodSeg(10, 6), { closed: true, profile: 'round' });
    bodyPivot.add(markNamedPart(makeMesh('snail_pedal_skirt', skirtGeo, matBelly)));

    // Light creamy ventral sole pad
    const soleGeo = makeCurvedPatch(sMid.rx * 1.55, L.len * 0.78, 0.026 * S, 0.5 / Math.max(0.2, sMid.rx), 0.12, { segX: 6, segY: 4, oval: 0.82 });
    const soleMesh = makeMesh('snail_ventral_sole', soleGeo, matBelly);
    soleMesh.rotation.x = Math.PI * 0.5;
    soleMesh.position.set(0, sMid.botY + 0.016 * S, 0);
    bodyPivot.add(soleMesh);

    // Soft lateral dorsal dermal ridges along anterior flanks
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const ridgePts = [];
        for (let i = 0; i <= 5; i++) {
            const zR = -L.halfL * 0.25 + (i / 5) * L.halfL * 0.92;
            const pt = torsoSpec.evalSurfaceAt(zR, sgn * 1.12, -0.008 * S);
            ridgePts.push(pt);
        }
        const ridgeGeo = makeTaperedTube(ridgePts, [0.024 * S, 0.032 * S, 0.034 * S, 0.030 * S, 0.024 * S, 0.016 * S], 12, 8);
        bodyPivot.add(makeMesh(`snail_flank_ridge_${side}`, ridgeGeo, matBelly));
    }

    // 2. Posterior Gastropod Tail
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S, style: 'terrestrial', name: 'snail_tail', zAttach: -L.halfL * 0.78,
        points: [
            [0, 0, 0],
            [0, -0.03 * S, -0.18 * S],
            [0, -0.05 * S, -0.36 * S],
            [0, -0.06 * S, -0.50 * S]
        ],
        radii: [0.16 * S, 0.12 * S, 0.072 * S, 0.028 * S],
        boneCount: 3, bonePrefix: 'tail',
        limitsDeg: { x: [-12, 16], y: [-30, 30] }
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-12, 16], y: [-30, 30] } });
    }
    const tailTipRidgeGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, scaleX: 0.75, scaleY: 0.55, scaleZ: 1.8 });
    const tailTipRidge = makeMesh('snail_tail_crest', tailTipRidgeGeo, matBelly);
    tailTipRidge.position.set(0, 0.03 * S, -0.06 * S);
    tailRes.bones[1].add(tailTipRidge);

    // 3. Anterior Neck, Gastropod Head, Eyestalks & Oral Tentacles
    const headSpec = {
        headProfile: 'gastropod_soft',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: 0.19 * S,
        snoutH: 0.14 * S,
        snoutDrop: 0.022 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matBody, {
        scale: S, name: 'snail_neck', zNeck: L.halfL * 0.78,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.18 * S, rMid: 0.15 * S, rTip: 0.125 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3,
        limitsDeg: { x: [-22, 26], y: [-36, 36], z: [-16, 16] }
    });

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 30], y: [-40, 40], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.18, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('snail_head', makeCreatureHeadLoft(headSpec), matBody));
    headOffset.add(headMesh);

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matBody, trim: matBelly }, {
        faceHost: headOffset, archetypeRole: 'gastropod_soft', skipEyes: true, skipNose: true, hasArticulatedJaw: false
    });

    // Subtle friendly oral fold & cheek cushions
    const smilePts = [
        [-0.055 * S, -0.028 * S, L.headLen * 0.74],
        [-0.022 * S, -0.042 * S, L.headLen * 0.80],
        [0, -0.045 * S, L.headLen * 0.815],
        [0.022 * S, -0.042 * S, L.headLen * 0.80],
        [0.055 * S, -0.028 * S, L.headLen * 0.74]
    ];
    headOffset.add(makeMesh('snail_oral_fold', makeTaperedTube(smilePts, 0.009 * S, 10, 6), matShellBand));

    // Articulated Upper Eyestalks with Glossy Stylized Eyes + Lower Oral Tentacles
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stalkAnchor = evalCreatureHeadPoint(headSpec, 0.44, sgn * 36, -0.016 * S);
        const stalkPivot = markNamedPart(makeBonePivot(`eyestalk_${side}_pivot`, headOffset, stalkAnchor, {
            role: 'eyestalk_sway', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-30, 35], y: [-25, 25], z: [-28, 28] }
        }));
        const stalkPts = [
            [0, -0.01 * S, 0],
            [sgn * 0.045 * S, 0.095 * S, 0.045 * S],
            [sgn * 0.082 * S, 0.205 * S, 0.092 * S],
            [sgn * 0.098 * S, 0.285 * S, 0.125 * S]
        ];
        const stalkGeo = makeTaperedTube(stalkPts, [0.036 * S, 0.026 * S, 0.022 * S, 0.030 * S], lodSeg(14, 10), lodSeg(10, 8));
        stalkPivot.add(markNamedPart(makeMesh(`snail_eyestalk_${side}`, stalkGeo, matBody)));

        const bulbPos = [sgn * 0.098 * S, 0.292 * S, 0.130 * S];
        const bulbMesh = makeMesh(`snail_eye_bulb_${side}`, makeSmoothBlob(0.048 * S, { wSeg: 12, hSeg: 10, scaleX: 1.0, scaleY: 1.05, scaleZ: 1.08 }), matBody);
        bulbMesh.position.set(...bulbPos);
        stalkPivot.add(bulbMesh);

        const eyeRes = buildStylizedEye(`snail_eye_${side}`, {
            radius: L.rEye, irisColor: pal.iris, scleraColor: '#FFFDF8',
            pupilShape: 'round', highlightStyle: 'anime_dual', depthScale: 0.72,
            showLash: false, showEyelid: true, eyelidColor: pal.body, skinMat: matBody
        });
        eyeRes.group.position.set(bulbPos[0] + sgn * 0.004 * S, bulbPos[1] + 0.004 * S, bulbPos[2] + 0.024 * S);
        eyeRes.group.rotation.set(-0.08, sgn * 0.16, 0);
        stalkPivot.add(eyeRes.group);

        // Lower oral feeler tentacles
        const tentAnchor = evalCreatureHeadPoint(headSpec, 0.74, sgn * 54, -0.012 * S);
        const tentPivot = makeBonePivot(`tentacle_${side}_pivot`, headOffset, tentAnchor, {
            role: 'tentacle_sway', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-25, 25], y: [-30, 30] }
        });
        const tentPts = [
            [0, 0, 0],
            [sgn * 0.048 * S, -0.018 * S, 0.052 * S],
            [sgn * 0.088 * S, -0.044 * S, 0.094 * S]
        ];
        tentPivot.add(makeMesh(`snail_tentacle_${side}`, makeTaperedTube(tentPts, [0.022 * S, 0.015 * S, 0.011 * S], 10, 8), matBody));
    }

    // 4. Colossal Logarithmic Spiral Shell (Hero Centerpiece with Asymmetric Spire)
    const shellGroup = makeGroup('snail_shell_assembly');
    shellGroup.position.set(0, L.shellBaseY, L.shellBaseZ);
    bodyPivot.add(shellGroup);

    // Mantle collar sealing the shell aperture cleanly into the snail's back
    const collarPts = [];
    const collarSteps = 20;
    for (let i = 0; i < collarSteps; i++) {
        const a = (i / collarSteps) * Math.PI * 2;
        collarPts.push([
            Math.cos(a) * L.rAperture * 0.92,
            -0.16 * S + Math.sin(a) * 0.06 * S,
            0.22 * S + Math.sin(a) * L.rAperture * 0.85
        ]);
    }
    shellGroup.add(markNamedPart(makeMesh('snail_mantle_collar', makeTaperedTube(collarPts, 0.065 * S, 22, 10, { closed: true }), matBelly)));

    // True 3D Helicospiral Shell Tube (2.35 turns, expanding smoothly from +X apex to flared aperture)
    const spiralPts = [];
    const spiralRads = [];
    const spiralSteps = 44;
    const totalTurns = 2.35;
    for (let i = 0; i <= spiralSteps; i++) {
        const u = i / spiralSteps;
        const theta = (1 - u) * totalTurns * Math.PI * 2 + 0.35;
        const grow = Math.pow(u, 1.38);
        const orbitR = (0.04 + 0.44 * grow) * S * shellScale;
        const tubeR = (0.032 + 0.31 * Math.pow(u, 1.25)) * S * shellScale;
        const xOff = (1 - u) * (1 - u) * 0.34 * S * shellScale + Math.sin(u * Math.PI) * 0.04 * S * shellScale;
        const yOff = 0.26 * S * shellScale + Math.sin(theta) * orbitR;
        const zOff = -0.14 * S * shellScale + Math.cos(theta) * orbitR;
        spiralPts.push([xOff, yOff, zOff]);
        spiralRads.push(tubeR);
    }
    const shellGeo = makeTaperedTube(spiralPts, spiralRads, lodSeg(48, 28), lodSeg(16, 10), {
        profile: 'round', capEnds: true
    });
    const shellMesh = markNamedPart(makeMesh('snail_spiral_shell', shellGeo, matShell));
    shellGroup.add(shellMesh);

    // Flared peristome aperture lip around the shell opening
    const lastPt = spiralPts[spiralPts.length - 1];
    const prevPt = spiralPts[spiralPts.length - 2];
    const lipDir = new THREE.Vector3(lastPt[0] - prevPt[0], lastPt[1] - prevPt[1], lastPt[2] - prevPt[2]).normalize();
    const lipUp = new THREE.Vector3(1, 0, 0);
    const lipSide = new THREE.Vector3().crossVectors(lipDir, lipUp).normalize();
    const lipTrueUp = new THREE.Vector3().crossVectors(lipSide, lipDir).normalize();
    const lipR = spiralRads[spiralRads.length - 1] * 1.04;
    const lipPts = [];
    for (let i = 0; i < 18; i++) {
        const a = (i / 18) * Math.PI * 2;
        const p = new THREE.Vector3(...lastPt)
            .addScaledVector(lipSide, Math.cos(a) * lipR)
            .addScaledVector(lipTrueUp, Math.sin(a) * lipR);
        lipPts.push([p.x, p.y, p.z]);
    }
    shellGroup.add(markNamedPart(makeMesh('snail_aperture_lip', makeTaperedTube(lipPts, 0.036 * S * shellScale, 20, 8, { closed: true }), matShellBand)));

    // Sculpted Radial Growth Ribs (Varices) along the outer spiral whorl
    const ribIndices = [16, 20, 24, 28, 32, 36, 40];
    for (const [idx, sIdx] of ribIndices.entries()) {
        const cPt = spiralPts[sIdx];
        const pPrev = spiralPts[Math.max(0, sIdx - 1)];
        const pNext = spiralPts[Math.min(spiralSteps, sIdx + 1)];
        const tang = new THREE.Vector3(pNext[0] - pPrev[0], pNext[1] - pPrev[1], pNext[2] - pPrev[2]).normalize();
        const refX = new THREE.Vector3(1, 0, 0);
        const nA = new THREE.Vector3().crossVectors(tang, refX).normalize();
        const nB = new THREE.Vector3().crossVectors(nA, tang).normalize();
        const rRib = spiralRads[sIdx] * 1.015;
        const ringPts = [];
        for (let j = 0; j < 14; j++) {
            const a = (j / 14) * Math.PI * 2;
            const p = new THREE.Vector3(...cPt)
                .addScaledVector(nA, Math.cos(a) * rRib)
                .addScaledVector(nB, Math.sin(a) * rRib);
            ringPts.push([p.x, p.y, p.z]);
        }
        const ribThick = (0.016 + (idx / ribIndices.length) * 0.014) * S * shellScale;
        shellGroup.add(makeMesh(`snail_shell_rib_${idx + 1}`, makeTaperedTube(ringPts, ribThick, 14, 6, { closed: true }), matShellBand));
    }

    // Asymmetric Spire Apex Boss (+X) & Deep Umbilicus Ring (-X)
    const apexPt = spiralPts[0];
    const apexGeo = makeLatheProfile([
        [0, 0], [0.068 * S * shellScale, 0.01 * S], [0.048 * S * shellScale, 0.06 * S],
        [0.022 * S * shellScale, 0.11 * S], [0, 0.13 * S]
    ], 12);
    const apexMesh = markNamedPart(makeMesh('snail_spire_apex', apexGeo, matShellBand));
    apexMesh.position.set(apexPt[0] - 0.02 * S, apexPt[1], apexPt[2]);
    apexMesh.rotation.z = -Math.PI * 0.5;
    shellGroup.add(apexMesh);

    const umbGeo = makeLatheProfile([
        [0, 0], [0.16 * S * shellScale, 0.01 * S], [0.13 * S * shellScale, 0.04 * S],
        [0.06 * S * shellScale, 0.02 * S], [0, 0.01 * S]
    ], 14);
    const umbMesh = makeMesh('snail_umbilicus_cap', umbGeo, matShellBand);
    umbMesh.position.set(-0.22 * S * shellScale, 0.28 * S * shellScale, -0.14 * S * shellScale);
    umbMesh.rotation.z = Math.PI * 0.5;
    shellGroup.add(umbMesh);

    // Natural Organic Moss Tufts on Shell (always on wild/expedition shells for rich storytelling)
    const mossSpots = [
        [spiralPts[26], 0.075], [spiralPts[30], 0.062], [spiralPts[34], 0.055]
    ];
    for (const [mIdx, [mPt, mRad]] of mossSpots.entries()) {
        const tuft = makeMesh(`snail_shell_moss_${mIdx + 1}`, makeSmoothBlob(mRad * S * shellScale, {
            wSeg: 8, hSeg: 6, amp: 0.18, freq: 3.2, scaleX: 1.2, scaleY: 0.52, scaleZ: 1.3, seed: 11 + mIdx * 7
        }), matMoss);
        const rLocal = spiralRads[26 + mIdx * 4] * 0.96;
        tuft.position.set(mPt[0] + (mIdx % 2 === 0 ? 0.04 : -0.05) * S, mPt[1] + rLocal * 0.72, mPt[2] + 0.02 * S);
        tuft.rotation.set((rand() - 0.5) * 0.25, (rand() - 0.5) * 0.4, (rand() - 0.5) * 0.25);
        shellGroup.add(tuft);
    }

    // 5. Tiered Mount Saddle, Stirrups, Bridle & Expedition Kit (gearTier 0..3)
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, (gearTier >= 1 ? 0.055 : 0.028) * S);

    if (gearTier >= 1) {
        const saddlePadGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.20 * S, L.saddleZ + 0.20 * S, {
            spanAngleDeg: 118, thickness: 0.026 * S, clearance: 0.008 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('snail_saddle_pad', saddlePadGeo, matLeather)));

        // Quilted saddle blanket edging underneath
        const blanketGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.24 * S, L.saddleZ + 0.24 * S, {
            spanAngleDeg: 132, thickness: 0.014 * S, clearance: 0.002 * S
        });
        bodyPivot.add(makeMesh('snail_saddle_blanket', blanketGeo, matCloth));

        // Sculpted Pommel (front) & Cantle (rear) framing the rider seat
        const pommel = makeMesh('snail_saddle_pommel', makeRoundedBox(0.24 * S, 0.085 * S, 0.075 * S, 0.025 * S, 2, 2.4), matLeather);
        pommel.position.set(0, seatPt[1] + 0.015 * S, L.saddleZ + 0.165 * S);
        pommel.rotation.x = 0.22;
        bodyPivot.add(pommel);

        const cantle = makeMesh('snail_saddle_cantle', makeRoundedBox(0.28 * S, 0.11 * S, 0.08 * S, 0.028 * S, 2, 2.4), matLeather);
        cantle.position.set(0, seatPt[1] + 0.032 * S, L.saddleZ - 0.165 * S);
        cantle.rotation.x = -0.25;
        bodyPivot.add(cantle);

        // Brass pommel emblem housing circular spiral decal
        const badgeHost = makeMesh('snail_pommel_badge', makeRoundedBox(0.085 * S, 0.085 * S, 0.022 * S, 0.012 * S, 2, 2.5), matMetal);
        badgeHost.position.set(0, seatPt[1] + 0.022 * S, L.saddleZ + 0.204 * S);
        bodyPivot.add(badgeHost);
        mountSurfaceDecal('snail_crest_decal', badgeHost, decalCrestMat, [0.068 * S, 0.068 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });

        // Neck harness collar + brass side rings for reins
        const neckCollarInfo = neckRes.evalNeckSurfaceAt(0.58, 0, 0.005 * S);
        const collarRingPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            const rC = neckCollarInfo.radius + 0.014 * S;
            collarRingPts.push([Math.cos(a) * rC, Math.sin(a) * rC * 0.92, 0]);
        }
        const neckHarness = makeMesh('snail_neck_harness', makeTaperedTube(collarRingPts, 0.018 * S, 16, 6, { closed: true }), matLeather);
        neckHarness.position.set(...neckCollarInfo.localPos);
        neckHarness.rotation.x = Math.PI * 0.35;
        neckCollarInfo.bone.add(neckHarness);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const buckle = makeMesh(`snail_girth_buckle_${side}`, makeRoundedBox(0.032 * S, 0.056 * S, 0.056 * S, 0.010 * S, 1, 2.4), matMetal);
            buckle.position.set(sgn * (sMid.rx + 0.014 * S), sMid.cy + 0.02 * S, L.saddleZ);
            bodyPivot.add(buckle);
        }
    }

    // Dynamic Swinging Stirrups (mandatory mounts_riding contract)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [
            sgn * (sMid.rx + 0.024 * S), sMid.cy + 0.06 * S, L.saddleZ + 0.02 * S
        ], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        if (gearTier >= 1) {
            const strap = makeMesh(`stirrup_strap_${side}`, makeRoundedBox(0.018 * S, L.stirrupDrop * 0.85, 0.036 * S, 0.006 * S, 1, 2.2), matLeather);
            strap.position.set(0, -L.stirrupDrop * 0.42, 0);
            stPivot.add(strap);
            const iron = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.028 * S, 0.085 * S, 0.095 * S, 0.012 * S, 1, 2.6), matMetal);
            iron.position.set(0, -L.stirrupDrop * 0.88, 0);
            stPivot.add(iron);
        }
        addSocket(`stirrup_${side}`, stPivot, [0, -L.stirrupDrop, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
    }

    // Tier 2: Hero Asymmetric Lantern Crane (-X), Flank Bedroll & Opposite Leather Satchel (+X)
    if (gearTier >= 2) {
        buildSaddleBedroll('snail_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matMetal }, {
            scale: S, zCenter: L.saddleZ - 0.14 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        // Curved wrought-brass lantern crane anchored to front-left (-X) shell rim
        const craneRoot = [-L.rAperture * 0.65, 0.56 * S * shellScale, 0.16 * S * shellScale];
        const craneTip = [-L.rAperture * 1.15, 0.66 * S * shellScale, 0.52 * S * shellScale];
        const cranePts = [
            craneRoot,
            [-L.rAperture * 0.88, 0.76 * S * shellScale, 0.34 * S * shellScale],
            craneTip
        ];
        shellGroup.add(markNamedPart(makeMesh('snail_lantern_crane', makeTaperedTube(cranePts, [0.022 * S, 0.018 * S, 0.014 * S], 12, 8), matMetal)));

        const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', shellGroup, craneTip, {
            role: 'lantern_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-28, 28], z: [-28, 28] }
        }));
        const chainLink = makeStrutBetween('snail_lantern_chain', [0, 0, 0], [0, -0.10 * S, 0], 0.008 * S, matMetal, { embed: 0.01 * S, parent: lanternPivot });
        chainLink.name = 'snail_lantern_chain';

        const capGeo = makeLatheProfile([
            [0, 0], [0.088 * S, 0], [0.072 * S, 0.036 * S], [0.028 * S, 0.068 * S], [0, 0.076 * S]
        ], 10);
        const lanternCap = makeMesh('snail_lantern_cap', capGeo, matMetal);
        lanternCap.position.set(0, -0.14 * S, 0);
        lanternPivot.add(lanternCap);

        const lanternGlass = makeMesh('snail_lantern_glass', makeLatheProfile([
            [0, 0], [0.062 * S, 0.01 * S], [0.070 * S, 0.06 * S], [0.062 * S, 0.11 * S], [0, 0.12 * S]
        ], 10), matGlass);
        lanternGlass.position.set(0, -0.26 * S, 0);
        lanternPivot.add(lanternGlass);

        const lanternCore = makeMesh('snail_lantern_core', makeSmoothBlob(0.034 * S, { wSeg: 8, hSeg: 6, scaleY: 1.35 }), matGlow);
        lanternCore.position.set(0, -0.20 * S, 0);
        lanternPivot.add(lanternCore);

        const lanternBase = makeMesh('snail_lantern_base', makeRoundedBox(0.11 * S, 0.032 * S, 0.11 * S, 0.010 * S, 1, 2.4), matMetal);
        lanternBase.position.set(0, -0.275 * S, 0);
        lanternPivot.add(lanternBase);

        // Asymmetric Expedition Leather Satchel mounted on +X shell flank
        const satchelFrame = makeGroup('snail_satchel_l');
        satchelFrame.position.set(L.rAperture * 0.96, 0.14 * S * shellScale, 0.04 * S * shellScale);
        satchelFrame.rotation.set(0.08, 0.25, -0.18);
        shellGroup.add(satchelFrame);

        satchelFrame.add(markNamedPart(makeMesh('snail_satchel_body', makeRoundedBox(0.14 * S, 0.22 * S, 0.26 * S, 0.028 * S, 2, 2.4), matLeather)));
        const flap = makeMesh('snail_satchel_flap', makeRoundedBox(0.155 * S, 0.095 * S, 0.27 * S, 0.022 * S, 2, 2.3), matLeather);
        flap.position.set(0.012 * S, 0.068 * S, 0);
        satchelFrame.add(flap);
        const clasp = makeMesh('snail_satchel_clasp', makeRoundedBox(0.032 * S, 0.055 * S, 0.045 * S, 0.008 * S, 1, 2.4), matMetal);
        clasp.position.set(0.082 * S, 0.02 * S, 0);
        satchelFrame.add(clasp);
    }

    // Tier 3: Royal Brass Shell Bands & Crown Caravan Rack
    if (gearTier >= 3) {
        const bandIndices = [22, 34];
        for (const [bIdx, sIdx] of bandIndices.entries()) {
            const cPt = spiralPts[sIdx];
            const pPrev = spiralPts[Math.max(0, sIdx - 1)];
            const pNext = spiralPts[Math.min(spiralSteps, sIdx + 1)];
            const tang = new THREE.Vector3(pNext[0] - pPrev[0], pNext[1] - pPrev[1], pNext[2] - pPrev[2]).normalize();
            const nA = new THREE.Vector3().crossVectors(tang, new THREE.Vector3(1, 0, 0)).normalize();
            const nB = new THREE.Vector3().crossVectors(nA, tang).normalize();
            const rBand = spiralRads[sIdx] * 1.032;
            const bPts = [];
            for (let j = 0; j < 16; j++) {
                const a = (j / 16) * Math.PI * 2;
                const p = new THREE.Vector3(...cPt)
                    .addScaledVector(nA, Math.cos(a) * rBand)
                    .addScaledVector(nB, Math.sin(a) * rBand);
                bPts.push([p.x, p.y, p.z]);
            }
            shellGroup.add(markNamedPart(makeMesh(`snail_brass_band_${bIdx + 1}`, makeTaperedTube(bPts, 0.022 * S * shellScale, 16, 6, { closed: true, profile: 'strap' }), matMetal)));
        }

        // Crown Caravan Wooden Platform & Travel Chest atop the Shell
        const crownY = 0.88 * S * shellScale;
        const crownZ = -0.14 * S * shellScale;
        const deck = markNamedPart(makeMesh('snail_crown_deck', makeRoundedBox(0.46 * S, 0.055 * S, 0.42 * S, 0.015 * S, 2, 2.3), matWood));
        deck.position.set(0.02 * S, crownY, crownZ);
        shellGroup.add(deck);

        for (const [sx, sz] of [[-0.18, -0.16], [0.18, -0.16], [-0.18, 0.16], [0.18, 0.16]]) {
            const post = makeMesh(`snail_rack_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.036 * S, 0.16 * S, 0.036 * S, 0.008 * S, 1, 2.3), matMetal);
            post.position.set(0.02 * S + sx * S, crownY + 0.09 * S, crownZ + sz * S);
            shellGroup.add(post);
        }
        const railF = makeMesh('snail_rack_rail_f', makeRoundedBox(0.42 * S, 0.026 * S, 0.026 * S, 0.008 * S, 1, 2.3), matWood);
        railF.position.set(0.02 * S, crownY + 0.145 * S, crownZ + 0.16 * S);
        shellGroup.add(railF);
        const railB = makeMesh('snail_rack_rail_b', makeRoundedBox(0.42 * S, 0.026 * S, 0.026 * S, 0.008 * S, 1, 2.3), matWood);
        railB.position.set(0.02 * S, crownY + 0.145 * S, crownZ - 0.16 * S);
        shellGroup.add(railB);

        const chest = markNamedPart(makeMesh('snail_caravan_chest', makeRoundedBox(0.28 * S, 0.18 * S, 0.22 * S, 0.022 * S, 2, 2.4), matWood));
        chest.position.set(-0.02 * S, crownY + 0.11 * S, crownZ - 0.02 * S);
        chest.rotation.y = 0.08;
        shellGroup.add(chest);

        const chestTrim = makeMesh('snail_chest_trim', makeRoundedBox(0.292 * S, 0.038 * S, 0.232 * S, 0.010 * S, 1, 2.4), matMetal);
        chestTrim.position.set(-0.02 * S, crownY + 0.145 * S, crownZ - 0.02 * S);
        chestTrim.rotation.y = 0.08;
        shellGroup.add(chestTrim);

        // Glowing brass brow crest on head harness
        const browGem = makeMesh('snail_brow_gem', makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, scaleX: 1.1, scaleY: 0.9, scaleZ: 0.6 }), matGlow);
        const browPt = evalCreatureHeadPoint(headSpec, 0.36, 0, 0.014 * S);
        browGem.position.set(...browPt);
        headOffset.add(browGem);
    }

    // 6. Standard Mount Sockets & Analytical Colliders
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('bridle_l', headOffset, [0.11 * S, 0.01 * S, L.headLen * 0.56], [0, 0, 0], { accepts: ['reins_anchor'] });
    addSocket('bridle_r', headOffset, [-0.11 * S, 0.01 * S, L.headLen * 0.56], [0, 0, 0], { accepts: ['reins_anchor'] });
    addSocket('head_top', headOffset, [0, L.craniumH * 0.56, L.headLen * 0.30], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.04 * S, L.headLen * 0.86], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('saddlebag_l', bodyPivot, [sMid.rx + 0.08 * S, sMid.cy + 0.10 * S, L.saddleZ - 0.08 * S], [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('saddlebag_r', bodyPivot, [-(sMid.rx + 0.08 * S), sMid.cy + 0.10 * S, L.saddleZ - 0.08 * S], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(torsoMesh, { name: 'col_snail_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(shellMesh, { name: 'col_snail_shell', type: 'sphere', parentNode: shellGroup, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.hipY).toFixed(4)),
            frontLegLength: Number((L.hipY).toFixed(4)),
            rearLegLength: Number((L.hipY).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((sFront.z - sRear.z).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number(L.stirrupDrop.toFixed(4))
        }
    });
}