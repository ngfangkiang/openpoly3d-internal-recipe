// Asset: mushroom_snail_mount | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi forest snail mount with spiral shell, spotted mushroom-cap canopy,
// conformed leather saddle, articulated eyestalks, and swinging firefly lantern.

export const meta = {
    id: 'mushroom_snail_mount',
    name: 'Mushroom-Cap Forest Snail Mount',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['mount', 'snail', 'mushroom', 'forest', 'fantasy', 'creature'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amanita_crimson', options: ['amanita_crimson', 'chanterelle_gold', 'biolum_indigo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.68, min: 1.50, max: 1.90, step: 0.08 },
        capSize: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.25, step: 0.05 },
        gearTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Amanita Forager', values: { colorway: 'amanita_crimson', accentColor: '', bodyLength: 1.68, capSize: 1.05, gearTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Forest Snail', values: { colorway: 'amanita_crimson', accentColor: '', bodyLength: 1.50, capSize: 0.85, gearTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Herbalist Mount', values: { colorway: 'chanterelle_gold', accentColor: '', bodyLength: 1.90, capSize: 1.25, gearTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Bioluminescent Twilight', values: { colorway: 'biolum_indigo', accentColor: '#00E5FF', bodyLength: 1.70, capSize: 1.10, gearTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Chanterelle Rider', values: { colorway: 'chanterelle_gold', accentColor: '#FF9E2C', bodyLength: 1.76, capSize: 1.15, gearTier: 1, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['forest_sprite_rider', 'firefly_lantern_staff', 'mossy_forest_stump', 'herbalist_foraging_pack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand, lodSeg,
        makeMat, makeMesh, makeGroup, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeConformedSaddlePad, buildSaddleBedroll,
        makeLoftSurface, makeTaperedTube, makeLatheProfile, makeRoundedBox, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, makeStrutBetween,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amanita_crimson', 'chanterelle_gold', 'biolum_indigo'], 'amanita_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.50, 1.90, 1.68);
    const capSize = clamp(options.capSize, 0.85, 1.25, 1.05);
    const gearTier = clampInt(options.gearTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, capSize, gearTier, nightMode, scale: S });

    const PALETTES = {
        amanita_crimson: {
            skin: '#D8C8A8', foot: '#F0E4CC', shell: '#7C5438', shellRim: '#583A26',
            cap: '#C93B4B', spots: '#FFF6E5', moss: '#4F8C42', leather: '#5A3A22',
            cloth: '#3B6E4C', brass: '#D4A24C', blush: '#FF8A80', glow: '#FF9E2C'
        },
        chanterelle_gold: {
            skin: '#C9D4A8', foot: '#EAEFD6', shell: '#6E563E', shellRim: '#4E3B28',
            cap: '#E09A34', spots: '#FFF4D6', moss: '#3B7A4A', leather: '#664226',
            cloth: '#8C4A32', brass: '#D8B058', blush: '#FFA07A', glow: '#FFE066'
        },
        biolum_indigo: {
            skin: '#8FA8B8', foot: '#CADAE4', shell: '#434B5E', shellRim: '#2B3140',
            cap: '#4B4696', spots: '#D6F6FF', moss: '#2E6F5E', leather: '#3B2E3E',
            cloth: '#2F5C78', brass: '#B8C4D0', blush: '#D48CE0', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.amanita_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.34 * S,
        chestRy: 0.25 * S,
        hipY: 0.24 * S,
        saddleZ: bodyLength * 0.20 * S,
        shellZ: -bodyLength * 0.19 * S,
        shellBaseY: 0.20 * S,
        rShell: 0.44 * S,
        rCap: 0.58 * capSize * S,
        capH: 0.36 * capSize * S,
        stemH: 0.30 * S,
        neckH: 0.38 * S,
        neckFwd: 0.30 * S,
        headLen: 0.34 * S,
        rEye: 0.044 * S
    });

    const matSkin = makeMat('mat_snail_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matFoot = makeMat('mat_snail_foot', 'organic_skin', { color: pal.foot, roughness: 0.48, metalness: 0.02 });
    const matShell = makeMat('mat_snail_shell', 'stone_mineral', { color: pal.shell, roughness: 0.62, metalness: 0.04, microKind: 'horn_bone' });
    const matShellRim = makeMat('mat_snail_shell_rim', 'secondary_trim', { color: pal.shellRim, roughness: 0.70, metalness: 0.04, microKind: 'bark' });
    const matCap = makeMat('mat_mushroom_cap', 'primary_surface', { color: pal.cap, roughness: 0.46, metalness: 0.02 });
    const matSpots = makeMat('mat_mushroom_spots', 'secondary_trim', { color: pal.spots, roughness: 0.72, metalness: 0.02 });
    const matMoss = makeMat('mat_forest_moss', 'wood_natural', { color: pal.moss, roughness: 0.88, metalness: 0.02, microKind: 'cloth' });
    const matLeather = makeMat('mat_saddle_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_forager_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matBlush = makeMat('mat_vinyl_blush', 'organic_skin', { color: pal.blush, roughness: 0.42, metalness: 0.02 });
    const matEye = makeMat('mat_snail_eye', 'glass_clear', { color: '#1A1C24', roughness: 0.10, metalness: 0.12 });
    const matEyeHi = makeMat('mat_eye_highlight', 'glass_clear', { color: '#FFFFFF', roughness: 0.08, metalness: 0.05 });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#D8F2FF', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_firefly_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matEmblemDecal = makeCanvasDecal('mat_forest_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#3B5939';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6C26E';
        ctx.lineWidth = w * 0.05;
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.04, r * 0.48, Math.PI, 0, false);
        ctx.closePath();
        ctx.fill();
        ctx.fillRect(cx - w * 0.08, cy - h * 0.04, w * 0.16, h * 0.24);
        ctx.fillStyle = '#C93B4B';
        for (const [ox, oy, sr] of [[-0.14, -0.14, 0.05], [0.12, -0.12, 0.045], [0.0, -0.22, 0.04]]) {
            ctx.beginPath();
            ctx.arc(cx + w * ox, cy + h * oy, w * sr, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, clipCircle: true, roughness: 0.48, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amanita_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_snail_skin) matByName.mat_snail_skin.color.set(p.skin);
        if (matByName.mat_snail_foot) matByName.mat_snail_foot.color.set(p.foot);
        if (matByName.mat_snail_shell) matByName.mat_snail_shell.color.set(p.shell);
        if (matByName.mat_snail_shell_rim) matByName.mat_snail_shell_rim.color.set(p.shellRim);
        if (matByName.mat_mushroom_cap) matByName.mat_mushroom_cap.color.set(p.cap);
        if (matByName.mat_mushroom_spots) matByName.mat_mushroom_spots.color.set(p.spots);
        if (matByName.mat_forest_moss) matByName.mat_forest_moss.color.set(p.moss);
        if (matByName.mat_saddle_leather) matByName.mat_saddle_leather.color.set(p.leather);
        if (matByName.mat_forager_cloth) matByName.mat_forager_cloth.color.set(p.cloth);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_vinyl_blush) matByName.mat_vinyl_blush.color.set(p.blush);
        if (matByName.mat_firefly_glow) {
            matByName.mat_firefly_glow.color.set(g);
            setDayEmissive(matByName.mat_firefly_glow, g, 0.30);
            setNightEmissive(matByName.mat_firefly_glow, g, 1.55);
        }
    });

    // ---- 1. Root Body & Muscular Gastropod Foot ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 12], y: [-30, 30], z: [-10, 10] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.94, 0.96, 0.025 * S, {
        dorsalRidge: 0.02, sternalKeel: 0.0, bellyFlat: 0.45
    });
    const torsoMesh = markNamedPart(makeMesh('snail_torso', torsoSpec.makeTorsoGeo({ tubularSeg: lodSeg(22, 12), radialSeg: lodSeg(16, 10) }), matSkin));
    bodyPivot.add(torsoMesh);

    const footPath = [
        [0, -L.hipY + 0.055 * S, -L.halfL * 1.08],
        [0, -L.hipY + 0.062 * S, -L.halfL * 0.50],
        [0, -L.hipY + 0.068 * S, 0],
        [0, -L.hipY + 0.066 * S, L.halfL * 0.55],
        [0, -L.hipY + 0.058 * S, L.halfL * 1.04]
    ];
    const footProfile = [
        [-1.0, -0.78], [-0.95, 0.15], [-0.62, 0.85], [0, 1.0],
        [0.62, 0.85], [0.95, 0.15], [1.0, -0.78], [0.55, -0.98],
        [0, -1.0], [-0.55, -0.98]
    ];
    const footStations = [
        { t: 0.0, profile: footProfile, scaleX: 0.18 * S, scaleY: 0.055 * S },
        { t: 0.25, profile: footProfile, scaleX: 0.39 * S, scaleY: 0.065 * S },
        { t: 0.52, profile: footProfile, scaleX: 0.42 * S, scaleY: 0.070 * S },
        { t: 0.80, profile: footProfile, scaleX: 0.38 * S, scaleY: 0.068 * S },
        { t: 1.0, profile: footProfile, scaleX: 0.22 * S, scaleY: 0.055 * S }
    ];
    const footSkirtGeo = makeLoftSurface(footPath, footStations, {
        tubularSeg: lodSeg(20, 12), radialSeg: lodSeg(14, 10),
        normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    bodyPivot.add(markNamedPart(makeMesh('snail_foot_skirt', footSkirtGeo, matFoot)));

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wavePts = [];
        const waveRadii = [];
        for (let i = 0; i <= 8; i++) {
            const u = i / 8;
            const z = (-0.82 + u * 1.66) * L.halfL;
            const sl = torsoSpec.evalAtZ(clamp(z, -L.halfL * 0.82, L.halfL * 0.82, 0));
            const ripple = Math.sin(u * Math.PI * 5.0) * 0.018 * S;
            wavePts.push([sgn * (sl.rx * 1.06 + ripple), -L.hipY + 0.048 * S + Math.abs(ripple) * 0.35, z]);
            waveRadii.push((0.036 + Math.sin(u * Math.PI) * 0.022) * S);
        }
        bodyPivot.add(makeMesh(`foot_ruffle_${side}`, makeTaperedTube(wavePts, waveRadii, lodSeg(18, 10), 8), matFoot));
    }

    // ---- 2. Neck, Soft Gastropod Head, Articulated Eyestalks & Oral Tentacles ----
    const headSpec = {
        headProfile: 'gastropod_soft',
        headLen: L.headLen,
        craniumW: 0.24 * S,
        craniumH: 0.21 * S,
        snoutW: 0.18 * S,
        snoutH: 0.14 * S,
        snoutDrop: 0.02 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matSkin, {
        scale: S, name: 'snail_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.18 * S, rMid: 0.145 * S, rTip: 0.125 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 30], y: [-45, 45], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('snail_head', makeCreatureHeadLoft(headSpec), matSkin));
    headOffset.add(headMesh);
    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matSkin, trim: matFoot }, {
        faceHost: headOffset, archetypeRole: 'gastropod_soft', skipEyes: true, skipNose: true, hasArticulatedJaw: false
    });

    const smilePts = [
        [-0.048 * S, -0.026 * S, L.headLen * 0.74],
        [-0.022 * S, -0.038 * S, L.headLen * 0.79],
        [0, -0.041 * S, L.headLen * 0.81],
        [0.022 * S, -0.038 * S, L.headLen * 0.79],
        [0.048 * S, -0.026 * S, L.headLen * 0.74]
    ];
    headOffset.add(makeMesh('snail_smile', makeTaperedTube(smilePts, 0.008 * S, 10, 6), matShellRim));

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const blushPt = evalCreatureHeadPoint(headSpec, 0.68, sgn * 64, -0.004 * S);
        const blushGeo = makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 0.55, scaleY: 0.78, scaleZ: 1.15, seed: sgn + 3 });
        const blush = makeMesh(`snail_blush_${side}`, blushGeo, matBlush);
        blush.position.set(...blushPt);
        headOffset.add(blush);

        const stalkRoot = evalCreatureHeadPoint(headSpec, 0.52, sgn * 34, -0.018 * S);
        const stalkPivot = markNamedPart(makeBonePivot(`eyestalk_${side}_pivot`, headOffset, stalkRoot, {
            role: 'eyestalk_sway', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-35, 40], y: [-25, 25], z: [-30, 30] }
        }));
        const stalkPts = [
            [0, 0, 0],
            [sgn * 0.035 * S, 0.11 * S, 0.045 * S],
            [sgn * 0.072 * S, 0.21 * S, 0.088 * S]
        ];
        const stalkRig = makeSkinnedTube(`eyestalk_${side}`, stalkPts, [0.032 * S, 0.024 * S, 0.026 * S], matSkin, {
            boneCount: 2, bonePrefix: `eyestalk_${side}`, parent: stalkPivot, tubularSeg: 12, radialSeg: 10
        });
        for (const b of stalkRig.bones) {
            registerJoint(b, { role: 'eyestalk_flex', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 25], z: [-25, 25] } });
        }
        const cupGeo = makeSmoothBlob(L.rEye * 1.16, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.0, scaleY: 1.05, scaleZ: 1.05, seed: sgn + 11 });
        const eyeCup = makeMesh(`eye_cup_${side}`, cupGeo, matSkin);
        eyeCup.position.set(0, 0.008 * S, -0.006 * S);
        stalkRig.tipBone.add(eyeCup);

        const orbGeo = makeSmoothBlob(L.rEye, { wSeg: 10, hSeg: 8, amp: 0.0, scaleX: 0.96, scaleY: 1.0, scaleZ: 0.92 });
        const eyeOrb = makeMesh(`eye_orb_${side}`, orbGeo, matEye);
        eyeOrb.position.set(sgn * 0.006 * S, 0.012 * S, 0.018 * S);
        stalkRig.tipBone.add(eyeOrb);

        const hiGeo = makeSmoothBlob(L.rEye * 0.28, { wSeg: 6, hSeg: 6, amp: 0.0 });
        const eyeHi = makeMesh(`eye_hi_${side}`, hiGeo, matEyeHi);
        eyeHi.position.set(sgn * 0.016 * S, 0.026 * S, 0.048 * S);
        stalkRig.tipBone.add(eyeHi);

        const tentRoot = evalCreatureHeadPoint(headSpec, 0.80, sgn * 50, -0.014 * S);
        const tentPts = [
            tentRoot,
            [tentRoot[0] + sgn * 0.042 * S, tentRoot[1] - 0.022 * S, tentRoot[2] + 0.052 * S],
            [tentRoot[0] + sgn * 0.072 * S, tentRoot[1] - 0.036 * S, tentRoot[2] + 0.095 * S]
        ];
        headOffset.add(makeMesh(`oral_tentacle_${side}`, makeTaperedTube(tentPts, [0.024 * S, 0.016 * S, 0.010 * S], 10, 8), matSkin));
    }

    // ---- 3. Trailing Gastropod Tail ----
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matSkin, {
        scale: S, style: 'terrestrial', name: 'snail_tail',
        zAttach: -L.halfL * 0.80,
        points: [[0, 0, 0], [0, -0.05 * S, -0.22 * S], [0, -0.09 * S, -0.42 * S]],
        radii: [0.16 * S, 0.105 * S, 0.032 * S], boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-15, 18], y: [-28, 28] } });
    }

    // ---- 4. Giant Spiral Snail Shell + Lush Mushroom-Cap Canopy ----
    const shellPivot = markNamedPart(makeBonePivot('shell_pivot', bodyPivot, [0, L.shellBaseY, L.shellZ], {
        role: 'shell_sway', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'z'],
        limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    const mantlePts = [];
    for (let i = 0; i <= 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        mantlePts.push([Math.cos(a) * L.rShell * 0.72, -0.05 * S + Math.sin(a) * 0.03 * S, Math.sin(a) * L.rShell * 0.78]);
    }
    shellPivot.add(markNamedPart(makeMesh('snail_mantle_collar', makeTaperedTube(mantlePts, 0.065 * S, 18, 10, { closed: true }), matFoot)));

    const spiralPts = [];
    const spiralRadii = [];
    const spiralSteps = 22;
    for (let i = 0; i <= spiralSteps; i++) {
        const t = i / spiralSteps;
        const theta = -0.35 + t * Math.PI * 3.15;
        const rOrb = L.rShell * (0.68 * Math.pow(0.46, t));
        const z = Math.cos(theta) * rOrb + 0.04 * S * (1 - t);
        const y = 0.24 * S + Math.sin(theta) * rOrb * 0.92;
        const x = (t * t) * 0.14 * S;
        spiralPts.push([x, y, z]);
        spiralRadii.push(L.rShell * (0.64 * Math.pow(0.28, t)));
    }
    const shellWhorl = markNamedPart(makeMesh('snail_shell_whorl', makeTaperedTube(spiralPts, spiralRadii, lodSeg(26, 16), lodSeg(14, 10)), matShell));
    shellPivot.add(shellWhorl);

    const lipGeo = makeLatheProfile([
        [0, -0.06 * S], [L.rShell * 0.64, -0.06 * S], [L.rShell * 0.72, 0.0],
        [L.rShell * 0.68, 0.05 * S], [L.rShell * 0.56, 0.05 * S], [0, 0.02 * S]
    ], lodSeg(18, 12));
    const shellLip = makeMesh('snail_shell_lip', lipGeo, matShellRim);
    shellLip.position.set(0, 0.08 * S, L.rShell * 0.58);
    shellLip.rotation.set(Math.PI * 0.42, 0, 0);
    shellPivot.add(shellLip);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const apexGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0.02 * S], [0.13 * S, 0.07 * S], [0.06 * S, 0.11 * S], [0, 0.13 * S]
        ], 12);
        const apex = makeMesh(`shell_apex_${side}`, apexGeo, matShellRim);
        apex.position.set(sgn * (L.rShell * 0.54 + (sgn > 0 ? 0.05 * S : 0)), 0.26 * S, -0.04 * S);
        apex.rotation.z = -sgn * Math.PI * 0.5;
        shellPivot.add(apex);
    }

    const mossBaseY = 0.58 * S;
    const mossRingPts = [];
    for (let i = 0; i <= 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        mossRingPts.push([Math.cos(a) * 0.22 * S, mossBaseY + Math.sin(a * 2) * 0.02 * S, -0.04 * S + Math.sin(a) * 0.24 * S]);
    }
    shellPivot.add(markNamedPart(makeMesh('shell_moss_ring', makeTaperedTube(mossRingPts, 0.062 * S, 16, 8, { closed: true }), matMoss)));

    const mossOffsets = [
        [0.18, 0.54, 0.16, 0.085], [-0.21, 0.52, 0.10, 0.095],
        [0.14, 0.50, -0.26, 0.090], [-0.16, 0.53, -0.22, 0.082]
    ];
    mossOffsets.forEach(([mx, my, mz, mr], idx) => {
        const tuft = makeMesh(`moss_tuft_${idx}`, makeSmoothBlob(mr * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.15, seed: idx + 19 }), matMoss);
        tuft.position.set(mx * S, my * S, mz * S);
        shellPivot.add(tuft);
    });

    // Mushroom Stem & Hero Toadstool Cap Canopy
    const stemTopY = mossBaseY + L.stemH;
    const stemPts = [
        [0.01 * S, mossBaseY - 0.10 * S, -0.04 * S],
        [0.02 * S, mossBaseY + L.stemH * 0.48, -0.05 * S],
        [0.0, stemTopY + 0.06 * S, -0.03 * S]
    ];
    shellPivot.add(markNamedPart(makeMesh('mushroom_stem', makeTaperedTube(stemPts, [0.165 * S, 0.135 * S, 0.12 * S], 12, 12), matSpots)));

    const capGroup = makeGroup('mushroom_cap_group');
    capGroup.position.set(0, stemTopY, -0.03 * S);
    capGroup.rotation.set(-0.07, 0.0, 0.05);
    shellPivot.add(capGroup);

    const capProfile = [
        [0, 0.02 * S],
        [L.rCap * 0.22, 0.015 * S],
        [L.rCap * 0.72, 0.025 * S],
        [L.rCap * 0.96, 0.005 * S],
        [L.rCap * 1.00, 0.045 * S],
        [L.rCap * 0.92, L.capH * 0.36],
        [L.rCap * 0.70, L.capH * 0.72],
        [L.rCap * 0.36, L.capH * 0.94],
        [0, L.capH]
    ];
    const capMesh = markNamedPart(makeMesh('mushroom_cap_dome', makeLatheProfile(capProfile, lodSeg(24, 16)), matCap));
    capGroup.add(capMesh);

    const gillCount = 10;
    for (let i = 0; i < gillCount; i++) {
        const ang = (i / gillCount) * Math.PI * 2;
        const gillLen = L.rCap * 0.74;
        const gill = makeMesh(`mushroom_gill_${i}`, makeRoundedBox(0.016 * S, 0.038 * S, gillLen, 0.005 * S, 1, 2.2), matSpots);
        const rMid = L.rCap * 0.50;
        gill.position.set(Math.sin(ang) * rMid, 0.012 * S, Math.cos(ang) * rMid);
        gill.rotation.y = ang;
        capGroup.add(gill);
    }

    const spotDefs = [
        [0.0, 0.94, 0.095], [0.55, 0.68, 0.088], [1.65, 0.60, 0.076], [2.75, 0.70, 0.092],
        [3.90, 0.64, 0.082], [5.15, 0.66, 0.078], [1.05, 0.32, 0.068], [4.55, 0.34, 0.072]
    ];
    spotDefs.forEach(([az, elevFrac, rFrac], idx) => {
        const radial = L.rCap * Math.cos(elevFrac * Math.PI * 0.46) * 0.96;
        const sy = L.capH * Math.sin(elevFrac * Math.PI * 0.48) + 0.018 * S;
        const sx = Math.cos(az) * radial;
        const sz = Math.sin(az) * radial;
        const rSpot = L.rCap * rFrac;
        const spot = makeMesh(`mushroom_spot_${idx}`, makeSmoothBlob(rSpot, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.05, scaleY: 0.42, scaleZ: 1.05, seed: idx + 31 }), matSpots);
        spot.position.set(sx, sy, sz);
        const tilt = (1 - elevFrac) * 1.12;
        spot.rotation.set(Math.sin(az) * tilt, 0, -Math.cos(az) * tilt);
        capGroup.add(spot);
    });

    // Satellite Baby Mushrooms on Shell Shoulder (Asymmetric Big-Medium-Small)
    const miniShrooms = [
        { pos: [0.24 * S, 0.50 * S, 0.16 * S], rot: [0.22, 0.2, -0.32], rM: 0.12 * S, hM: 0.15 * S },
        { pos: [-0.26 * S, 0.48 * S, -0.18 * S], rot: [-0.20, -0.1, 0.35], rM: 0.105 * S, hM: 0.13 * S },
        { pos: [-0.18 * S, 0.44 * S, -0.28 * S], rot: [-0.32, 0.1, 0.20], rM: 0.078 * S, hM: 0.095 * S }
    ];
    miniShrooms.forEach((ms, idx) => {
        const mg = makeGroup(`mini_shroom_${idx}`);
        mg.position.set(...ms.pos);
        mg.rotation.set(...ms.rot);
        const st = makeMesh(`mini_stem_${idx}`, makeLatheProfile([
            [0, -0.04 * S], [ms.rM * 0.30, -0.04 * S], [ms.rM * 0.24, ms.hM], [0, ms.hM]
        ], 8), matSpots);
        const cp = makeMesh(`mini_cap_${idx}`, makeLatheProfile([
            [0, ms.hM - 0.01 * S], [ms.rM, ms.hM - 0.01 * S], [ms.rM * 0.85, ms.hM + ms.rM * 0.52], [0, ms.hM + ms.rM * 0.72]
        ], 12), matCap);
        mg.add(st, cp);
        shellPivot.add(mg);
    });

    // Rear-Side Brass Forest Crest Medallion + Circle Canvas Decal
    const medGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.102 * S, 0.014 * S], [0.092 * S, 0.026 * S], [0, 0.026 * S]
    ], 16);
    const medPlate = makeMesh('shell_medallion_plate', medGeo, matBrass);
    medPlate.position.set(0, 0.30 * S, -L.rShell * 0.86);
    medPlate.rotation.set(-Math.PI * 0.52, 0, 0);
    shellPivot.add(medPlate);
    mountSurfaceDecal('shell_emblem_decal', medPlate, matEmblemDecal, [0.155 * S, 0.155 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // ---- 5. Saddle, Tack, Swinging Stirrups & Gear Tiers (0..3) ----
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.036 * S);

    if (gearTier >= 1) {
        const padGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.17 * S, L.saddleZ + 0.17 * S, {
            thickness: 0.024 * S, spanAngleDeg: 112
        });
        bodyPivot.add(markNamedPart(makeMesh('snail_saddle_pad', padGeo, matLeather)));

        const pommelPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.155 * S, 0, 0.032 * S);
        const pommelPts = [
            [-0.14 * S, pommelPt[1] - 0.02 * S, pommelPt[2]],
            [0, pommelPt[1] + 0.055 * S, pommelPt[2] + 0.015 * S],
            [0.14 * S, pommelPt[1] - 0.02 * S, pommelPt[2]]
        ];
        bodyPivot.add(makeMesh('saddle_pommel', makeTaperedTube(pommelPts, [0.022 * S, 0.030 * S, 0.022 * S], 10, 8), matLeather));

        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.16 * S, 0, 0.035 * S);
        const cantlePts = [
            [-0.16 * S, cantlePt[1] - 0.015 * S, cantlePt[2]],
            [0, cantlePt[1] + 0.075 * S, cantlePt[2] - 0.022 * S],
            [0.16 * S, cantlePt[1] - 0.015 * S, cantlePt[2]]
        ];
        bodyPivot.add(makeMesh('saddle_cantle', makeTaperedTube(cantlePts, [0.024 * S, 0.036 * S, 0.024 * S], 10, 8), matCloth));

        const girthPts = [];
        for (let i = 0; i <= 12; i++) {
            const ang = -Math.PI * 0.72 + (i / 12) * Math.PI * 1.44;
            girthPts.push(torsoSpec.evalSurfaceAt(L.saddleZ, ang, 0.012 * S));
        }
        bodyPivot.add(makeMesh('saddle_girth_strap', makeTaperedTube(girthPts, 0.014 * S, 16, 6, { profile: 'strap' }), matBrass));

        const collarPts = [];
        for (let i = 0; i <= 10; i++) {
            const a = (i / 10) * Math.PI * 2;
            collarPts.push([Math.cos(a) * 0.132 * S, Math.sin(a) * 0.112 * S, L.headLen * 0.18]);
        }
        headOffset.add(makeMesh('snail_bridle_collar', makeTaperedTube(collarPts, 0.014 * S, 14, 6, { closed: true }), matLeather));
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const ring = makeMesh(`bridle_ring_${side}`, makeRoundedBox(0.016 * S, 0.038 * S, 0.038 * S, 0.008 * S, 1, 2.5), matBrass);
            ring.position.set(sgn * 0.135 * S, -0.01 * S, L.headLen * 0.22);
            headOffset.add(ring);
        }
    }

    if (gearTier >= 2) {
        buildSaddleBedroll('snail_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matBrass }, {
            scale: S, zCenter: L.saddleZ - 0.02 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        const satFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.04 * S, Math.PI * 0.44, 0.036 * S);
        const satchel = makeGroup('forager_satchel_l');
        satchel.position.set(...satFrame.pos);
        satchel.rotation.set(0, 0.08, -0.42);
        const satBody = makeMesh('satchel_body_l', makeRoundedBox(0.085 * S, 0.14 * S, 0.18 * S, 0.022 * S, 2, 2.3), matLeather);
        const satFlap = makeMesh('satchel_flap_l', makeRoundedBox(0.095 * S, 0.055 * S, 0.188 * S, 0.016 * S, 2, 2.3), matCloth);
        satFlap.position.set(0.006 * S, 0.045 * S, 0);
        const satClasp = makeMesh('satchel_clasp_l', makeRoundedBox(0.024 * S, 0.036 * S, 0.032 * S, 0.008 * S, 1, 2.4), matBrass);
        satClasp.position.set(0.048 * S, 0.012 * S, 0);
        satchel.add(satBody, satFlap, satClasp);
        bodyPivot.add(satchel);

        // Hero Asymmetric Firefly Lantern Hanging Under Mushroom Cap Rim
        const lanternAnchor = [-L.rCap * 0.72, 0.01 * S, L.rCap * 0.42];
        const hook = makeStrutBetween('lantern_hook', [lanternAnchor[0], 0.05 * S, lanternAnchor[2]], [lanternAnchor[0], -0.04 * S, lanternAnchor[2]], 0.010 * S, matBrass, { embed: 0.02 * S, parent: capGroup });
        hook.castShadow = true;

        const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', capGroup, [lanternAnchor[0], -0.035 * S, lanternAnchor[2]], {
            role: 'lantern_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 25], z: [-25, 25] }
        }));
        const lanCap = makeMesh('lantern_cap', makeLatheProfile([
            [0, -0.045 * S], [0.068 * S, -0.045 * S], [0.042 * S, -0.012 * S], [0, 0.0]
        ], 10), matBrass);
        const lanBase = makeMesh('lantern_base', makeLatheProfile([
            [0, -0.18 * S], [0.058 * S, -0.18 * S], [0.064 * S, -0.155 * S], [0, -0.155 * S]
        ], 10), matBrass);
        const lanGlass = makeMesh('lantern_glass', makeLatheProfile([
            [0, -0.158 * S], [0.052 * S, -0.158 * S], [0.056 * S, -0.10 * S], [0.048 * S, -0.044 * S], [0, -0.044 * S]
        ], 12), matGlass);
        const lanCore = makeMesh('lantern_firefly_core', makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, amp: 0.06 }), matGlow);
        lanCore.position.set(0, -0.102 * S, 0);
        lanternPivot.add(lanCap, lanBase, lanGlass, lanCore);
        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2;
            makeStrutBetween(`lantern_rib_${i}`, [Math.cos(a) * 0.058 * S, -0.046 * S, Math.sin(a) * 0.058 * S], [Math.cos(a) * 0.058 * S, -0.158 * S, Math.sin(a) * 0.058 * S], 0.005 * S, matBrass, { embed: 0.008 * S, parent: lanternPivot });
        }

        // Brass Shell Harness Band + Rivets
        const harnessPts = [];
        for (let i = 0; i <= 10; i++) {
            const a = -0.3 + (i / 10) * (Math.PI + 0.6);
            harnessPts.push([Math.cos(a) * (L.rShell * 0.72), 0.14 * S + Math.sin(a) * 0.34 * S, -0.05 * S + Math.sin(a) * 0.08 * S]);
        }
        shellPivot.add(makeMesh('shell_harness_band', makeTaperedTube(harnessPts, 0.018 * S, 16, 6, { profile: 'strap' }), matBrass));
    }

    if (gearTier >= 3) {
        for (let i = 0; i < 3; i++) {
            const ang = Math.PI * 0.68 + i * 0.38;
            const px = Math.cos(ang) * L.rCap * 0.86;
            const pz = Math.sin(ang) * L.rCap * 0.86;
            const chime = makeMesh(`cap_chime_${i}`, makeRoundedBox(0.018 * S, 0.085 * S, 0.018 * S, 0.006 * S, 1, 2.2), matBrass);
            chime.position.set(px, -0.032 * S, pz);
            capGroup.add(chime);
            const spore = makeMesh(`cap_spore_bead_${i}`, makeSmoothBlob(0.020 * S, { wSeg: 6, hSeg: 6, amp: 0.0 }), matGlow);
            spore.position.set(px, -0.082 * S, pz);
            capGroup.add(spore);
        }

        const rack = makeGroup('herbalist_vial_rack');
        rack.position.set(0.18 * S, 0.36 * S, -L.rShell * 0.78);
        rack.rotation.set(0.18, -0.32, 0.12);
        const rackBar = makeMesh('vial_rack_bar', makeRoundedBox(0.16 * S, 0.042 * S, 0.058 * S, 0.012 * S, 1, 2.3), matLeather);
        rack.add(rackBar);
        for (let v = -1; v <= 1; v++) {
            const vial = makeMesh(`potion_vial_${v + 1}`, makeLatheProfile([
                [0, -0.04 * S], [0.020 * S, -0.04 * S], [0.022 * S, 0.02 * S], [0.010 * S, 0.055 * S], [0, 0.055 * S]
            ], 8), v === 0 ? matGlow : matGlass);
            vial.position.set(v * 0.048 * S, 0.025 * S, 0);
            rack.add(vial);
        }
        shellPivot.add(rack);
    }

    // ---- 6. Mandatory Sockets & Analytical Colliders ----
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = markNamedPart(mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.022 * S), sMid.cy + 0.04 * S, L.saddleZ + 0.04 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        }));
        if (gearTier >= 1) {
            const strap = makeMesh(`stirrup_strap_${side}`, makeRoundedBox(0.014 * S, 0.16 * S, 0.026 * S, 0.005 * S, 1, 2.2), matLeather);
            strap.position.set(0, -0.08 * S, 0);
            const iron = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.024 * S, 0.075 * S, 0.075 * S, 0.010 * S, 1, 2.6), matBrass);
            iron.position.set(0, -0.18 * S, 0);
            stPivot.add(strap, iron);
        }
        addSocket(`stirrup_${side}`, stPivot, [0, -0.21 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.135 * S, -0.01 * S, L.headLen * 0.24], [0, 0, 0], { accepts: ['reins_anchor'] });
        addSocket(`saddlebag_${side}`, bodyPivot, [sgn * (sMid.rx + 0.04 * S), sMid.cy + 0.02 * S, L.saddleZ - 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addSocket('head_top', headOffset, [0, 0.12 * S, L.headLen * 0.34], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.038 * S, L.headLen * 0.84], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_snail_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(shellPivot, { name: 'col_snail_shell', type: 'sphere', parentNode: shellPivot, layer: 'creature' });
    addAutoCollider(headMesh, { name: 'col_snail_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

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
            axleSpan: Number((L.halfL * 1.15).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.21 * S).toFixed(4))
        }
    });
}