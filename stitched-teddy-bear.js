// Asset: stitched_teddy_bear | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi hand-stitched plush teddy bear with button/X-stitch eyes, patchwork seams, bow tie, and glowing heart charm.

export const meta = {
    id: 'stitched_teddy_bear',
    name: 'Stitched Teddy Bear',
    pack: 'detective_mystery_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'keepsake_clue'],
    sceneTags: ['teddy', 'bear', 'plush', 'stitched', 'toy', 'mystery', 'clue', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_honey', options: ['classic_honey', 'vintage_cocoa', 'gothic_plum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        headScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasPatchworkAndBow: { type: 'boolean', group: 'structure', default: true },
        hasButtonEyeMissing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Heirloom Stitched Bear', values: { colorway: 'classic_honey', accentColor: '', headScale: 1.0, hasPatchworkAndBow: true, hasButtonEyeMissing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Plushie', values: { colorway: 'vintage_cocoa', accentColor: '', headScale: 0.90, hasPatchworkAndBow: false, hasButtonEyeMissing: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Jumbo Collector Bear', values: { colorway: 'classic_honey', accentColor: '#C93B4B', headScale: 1.15, hasPatchworkAndBow: true, hasButtonEyeMissing: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Enchanted Midnight Bear', values: { colorway: 'gothic_plum', accentColor: '#00E5FF', headScale: 1.05, hasPatchworkAndBow: true, hasButtonEyeMissing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Twin-Button Keepsake', values: { colorway: 'vintage_cocoa', accentColor: '#D4A24C', headScale: 1.10, hasPatchworkAndBow: true, hasButtonEyeMissing: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['vintage_clue_magnifier', 'music_box_locket', 'patchwork_rag_doll', 'antique_diary_notebook'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferPropVfxRoleProfile, makeMat, makeMesh,
        makeLatheProfile, makeSmoothBlob, makeTaperedTube, makeRoundedBox, makeBeveledExtrude,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_honey', 'vintage_cocoa', 'gothic_plum'], 'classic_honey');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const headScale = clamp(options.headScale, 0.85, 1.18, 1.0);
    const hasPatchworkAndBow = options.hasPatchworkAndBow !== undefined ? Boolean(options.hasPatchworkAndBow) : true;
    const hasButtonEyeMissing = options.hasButtonEyeMissing !== undefined ? Boolean(options.hasButtonEyeMissing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, headScale, hasPatchworkAndBow, hasButtonEyeMissing, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'loot_pickup', sceneTags: meta.sceneTags
    });

    const PALETTES = {
        classic_honey: { plush: '#B87B4B', muzzle: '#EED9BA', patch: '#C93B4B', patchAlt: '#4B6D8A', thread: '#3B261C', heart: '#E0485A', button: '#1E1A1C' },
        vintage_cocoa: { plush: '#7E5539', muzzle: '#DFC7A7', patch: '#3B8C5A', patchAlt: '#C88D48', thread: '#E8D8BE', heart: '#FF9E2C', button: '#1B181A' },
        gothic_plum: { plush: '#5E4B66', muzzle: '#D4C9D8', patch: '#8F3D5E', patchAlt: '#3A495C', thread: '#E5DCEB', heart: '#FF3B6B', button: '#18161C' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_honey;
    const accentHex = resolveHex(accentColor, pal.patch);
    const heartHex = resolveHex(accentColor, pal.heart);

    const L = strictLayout({
        S,
        headScale,
        torsoH: 0.208 * S,
        rTorsoX: 0.098 * S,
        rTorsoZ: 0.088 * S,
        neckY: 0.194 * S,
        rHead: 0.094 * S * headScale,
        rEar: 0.033 * S * headScale,
        rLeg: 0.041 * S,
        legLen: 0.125 * S,
        rArm: 0.032 * S,
        rButton: 0.0155 * S * headScale,
        rTail: 0.028 * S,
        rStitch: 0.0028 * S
    });

    const matPlush = makeMat('mat_bear_plush', 'primary_surface', {
        color: pal.plush, roughness: 0.88, metalness: 0.0,
        microKind: 'cloth_fold', aoMode: 'warm', aoBottom: 0.72, aoTop: 1.04
    });
    const matMuzzle = makeMat('mat_bear_muzzle', 'secondary_trim', {
        color: pal.muzzle, roughness: 0.84, metalness: 0.0,
        microKind: 'cloth', aoMode: 'warm', aoBottom: 0.80, aoTop: 1.03
    });
    const matPatch = makeMat('mat_bear_patch', 'cloth_accent', {
        color: accentHex, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPatchAlt = makeMat('mat_bear_patch_alt', 'cloth_accent', {
        color: pal.patchAlt, roughness: 0.82, metalness: 0.0, microKind: 'cloth'
    });
    const matThread = makeMat('mat_bear_thread', 'secondary_trim', {
        color: pal.thread, roughness: 0.80, metalness: 0.0
    });
    const matButton = makeMat('mat_bear_button', 'metal_hardware', {
        color: pal.button, roughness: 0.14, metalness: 0.16, hdrMetalness: 0.28, surfaceFinish: 'glossy'
    });
    const matBrass = makeMat('mat_bear_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matHeart = makeMat('mat_bear_heart_core', 'emissive_core', {
        color: heartHex, roughness: 0.22, metalness: 0.08,
        emissive: heartHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
        dayEmissive: heartHex, dayEmissiveIntensity: 0.16,
        nightEmissive: heartHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matTagPaper = makeMat('mat_bear_tag_cloth', 'secondary_trim', {
        color: '#F3E8D2', roughness: 0.85, metalness: 0.0, microKind: 'cloth'
    });
    const matTagDecal = makeCanvasDecal('mat_bear_tag_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F3E8D2';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#8C5E3C';
        ctx.lineWidth = 8;
        ctx.setLineDash([14, 10]);
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.setLineDash([]);
        ctx.fillStyle = '#3B261C';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('HANDMADE', w * 0.5, h * 0.42, w - 48);
        ctx.fillStyle = '#A63A46';
        ctx.font = 'bold 54px sans-serif';
        ctx.fillText('NO. 07', w * 0.5, h * 0.76, w - 48);
    }, { width: 256, height: 192, roughness: 0.84, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_honey;
        const acc = rHex(applied.accentColor, p.patch);
        const hrt = rHex(applied.accentColor, p.heart);
        if (matByName.mat_bear_plush) matByName.mat_bear_plush.color.set(p.plush);
        if (matByName.mat_bear_muzzle) matByName.mat_bear_muzzle.color.set(p.muzzle);
        if (matByName.mat_bear_patch) matByName.mat_bear_patch.color.set(acc);
        if (matByName.mat_bear_patch_alt) matByName.mat_bear_patch_alt.color.set(p.patchAlt);
        if (matByName.mat_bear_thread) matByName.mat_bear_thread.color.set(p.thread);
        if (matByName.mat_bear_heart_core) {
            matByName.mat_bear_heart_core.color.set(hrt);
            setDayEmissive(matByName.mat_bear_heart_core, hrt, 0.16);
            setNightEmissive(matByName.mat_bear_heart_core, hrt, 1.35);
        }
    });

    // --- 1. Seated Plush Torso & Belly ---
    const torsoGeo = makeLatheProfile([
        [0, 0],
        [L.rTorsoX * 0.74, 0],
        [L.rTorsoX * 0.96, L.torsoH * 0.14],
        [L.rTorsoX * 1.04, L.torsoH * 0.36],
        [L.rTorsoX * 0.94, L.torsoH * 0.62],
        [L.rTorsoX * 0.74, L.torsoH * 0.84],
        [L.rTorsoX * 0.54, L.torsoH * 0.96],
        [0, L.torsoH]
    ], 20, [1.0, 1.0, L.rTorsoZ / L.rTorsoX]);
    animGroup.add(markNamedPart(makeMesh('bear_torso', torsoGeo, matPlush)));
    torsoGeo.dispose();

    const bellyGeo = makeSmoothBlob(L.rTorsoX * 0.66, {
        wSeg: 14, hSeg: 12, amp: 0.015, freq: 2.0, scaleX: 0.96, scaleY: 1.08, scaleZ: 0.42, seed: 5
    });
    const bellyMesh = makeMesh('bear_belly_panel', bellyGeo, matMuzzle);
    bellyMesh.position.set(0, L.torsoH * 0.42, L.rTorsoZ * 0.72);
    bellyMesh.rotation.x = -0.10;
    animGroup.add(bellyMesh);
    bellyGeo.dispose();

    // Front vertical torso seam + tactile cross-stitches
    const frontSeamPts = [
        [0, L.torsoH * 0.12, L.rTorsoZ * 0.98],
        [0, L.torsoH * 0.42, L.rTorsoZ * 1.03],
        [0, L.torsoH * 0.74, L.rTorsoZ * 0.86]
    ];
    const frontSeamGeo = makeTaperedTube(frontSeamPts, L.rStitch * 0.85, 8, 6);
    animGroup.add(makeMesh('bear_front_seam', frontSeamGeo, matThread));
    frontSeamGeo.dispose();

    const dashGeo = makeRoundedBox(0.014 * S, L.rStitch * 1.5, L.rStitch * 1.3, L.rStitch * 0.5, 1, 2.2);
    for (let i = 0; i < 4; i++) {
        const u = 0.24 + i * 0.14;
        const st = makeMesh(`bear_belly_stitch_${i + 1}`, dashGeo, matThread);
        st.position.set(0, L.torsoH * u, L.rTorsoZ * (1.03 - Math.abs(u - 0.40) * 0.28));
        st.rotation.z = (i % 2 === 0 ? 0.14 : -0.14);
        animGroup.add(st);
    }

    // Back bobtail, vertical back seam & stitches (back_34 polish)
    const tailGeo = makeSmoothBlob(L.rTail, { wSeg: 12, hSeg: 10, amp: 0.06, freq: 3.1, scaleX: 1.0, scaleY: 0.95, scaleZ: 0.95, seed: 19 });
    const tailMesh = markNamedPart(makeMesh('bear_bobtail', tailGeo, matPlush));
    tailMesh.position.set(0, L.rTail * 1.45, -L.rTorsoZ * 0.92);
    animGroup.add(tailMesh);
    tailGeo.dispose();

    const backSeamPts = [
        [0, L.rTail * 2.1, -L.rTorsoZ * 0.96],
        [0, L.torsoH * 0.46, -L.rTorsoZ * 0.98],
        [0, L.torsoH * 0.82, -L.rTorsoZ * 0.72]
    ];
    const backSeamGeo = makeTaperedTube(backSeamPts, L.rStitch * 0.9, 8, 6);
    animGroup.add(makeMesh('bear_back_seam', backSeamGeo, matThread));
    backSeamGeo.dispose();

    for (let i = 0; i < 5; i++) {
        const u = 0.26 + i * 0.125;
        const bst = makeMesh(`bear_back_stitch_${i + 1}`, dashGeo, matThread);
        bst.position.set(0, L.torsoH * u, -L.rTorsoZ * (0.99 - Math.max(0, u - 0.45) * 0.62));
        bst.rotation.z = (i % 2 === 0 ? 0.20 : -0.20);
        animGroup.add(bst);
    }

    // Woven care/evidence tag tucked into lower-right back seam
    const tagMesh = markNamedPart(makeMesh('bear_care_tag', makeRoundedBox(0.036 * S, 0.026 * S, 0.005 * S, 0.0018 * S, 1, 2.2), matTagPaper));
    tagMesh.position.set(-L.rTorsoX * 0.72, L.torsoH * 0.24, -L.rTorsoZ * 0.78);
    tagMesh.rotation.set(0.10, -2.25, -0.14);
    animGroup.add(tagMesh);
    mountSurfaceDecal('bear_care_tag_label', tagMesh, matTagDecal, [0.032 * S, 0.022 * S], {
        face: '+z', surfaceOffset: 0.0018 * S, conformToSurface: 'auto'
    });

    // --- 2. Stitched Glowing Heart Charm (core_pivot) ---
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [L.rTorsoX * 0.34, L.torsoH * 0.66, L.rTorsoZ * 0.85], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-15, 15] }
    });
    const heartPts = [
        [0, -0.017 * S],
        [0.016 * S, -0.002 * S],
        [0.017 * S, 0.011 * S],
        [0.008 * S, 0.016 * S],
        [0, 0.008 * S],
        [-0.008 * S, 0.016 * S],
        [-0.017 * S, 0.011 * S],
        [-0.016 * S, -0.002 * S]
    ];
    const heartGeo = makeBeveledExtrude(heartPts, 0.009 * S, 0.003 * S, { cornerRadius: 0.003 * S, bevelSegments: 2 });
    const heartMesh = markNamedPart(makeMesh('bear_heart_charm', heartGeo, matHeart));
    heartMesh.rotation.set(-0.24, 0.34, -0.12);
    corePivot.add(heartMesh);
    heartGeo.dispose();

    // --- 3. Seated Splayed Plush Legs & Stitched Paw Pads ---
    const toeGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const legPts = [
            [sgn * L.rTorsoX * 0.56, L.rLeg * 1.04, 0.015 * S],
            [sgn * L.rTorsoX * 0.78, L.rLeg * 1.02, L.rTorsoZ * 0.88],
            [sgn * L.rTorsoX * 0.96, L.rLeg * 1.08, L.rTorsoZ + L.legLen * 0.68]
        ];
        const legGeo = makeTaperedTube(legPts, [L.rLeg * 0.96, L.rLeg * 0.90, L.rLeg * 1.04], 12, 12);
        animGroup.add(markNamedPart(makeMesh(`bear_leg_${side}`, legGeo, matPlush)));
        legGeo.dispose();

        const footPos = [sgn * L.rTorsoX * 1.00, L.rLeg * 1.12, L.rTorsoZ + L.legLen * 0.80];
        const footGeo = makeSmoothBlob(L.rLeg * 1.14, { wSeg: 12, hSeg: 10, amp: 0.02, freq: 2.0, scaleX: 0.94, scaleY: 1.06, scaleZ: 0.68, seed: side === 'l' ? 21 : 22 });
        const footMesh = makeMesh(`bear_foot_${side}`, footGeo, matPlush);
        footMesh.position.set(footPos[0], footPos[1], footPos[2]);
        footMesh.rotation.set(-0.18, sgn * 0.24, 0);
        animGroup.add(footMesh);
        footGeo.dispose();

        const padGeo = makeLatheProfile([
            [0, 0], [L.rLeg * 0.76, 0], [L.rLeg * 0.80, 0.008 * S], [0, 0.010 * S]
        ], 14, [0.92, 1.0, 1.08]);
        const padMesh = makeMesh(`bear_paw_pad_${side}`, padGeo, matMuzzle);
        padMesh.position.set(footPos[0] + sgn * 0.005 * S, footPos[1] - 0.002 * S, footPos[2] + L.rLeg * 0.62);
        padMesh.rotation.set(Math.PI * 0.5 - 0.18, 0, -sgn * 0.24);
        animGroup.add(padMesh);
        padGeo.dispose();

        for (let t = -1; t <= 1; t++) {
            const toe = makeMesh(`bear_toe_${side}_${t + 2}`, toeGeo, matPlush);
            toe.position.set(
                footPos[0] + sgn * 0.006 * S + t * 0.015 * S,
                footPos[1] + 0.018 * S - Math.abs(t) * 0.004 * S,
                footPos[2] + L.rLeg * 0.72
            );
            toe.scale.set(0.95, 1.05, 0.65);
            animGroup.add(toe);
        }
    }
    toeGeo.dispose();

    // --- 4. Chubby Asymmetric Plush Arms ---
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const liftY = sgn > 0 ? 0.022 * S : -0.010 * S;
        const armPts = [
            [sgn * L.rTorsoX * 0.68, L.torsoH * 0.78, 0.005 * S],
            [sgn * L.rTorsoX * 1.06, L.torsoH * 0.58 + liftY * 0.5, L.rTorsoZ * 0.44],
            [sgn * L.rTorsoX * 1.14, L.torsoH * 0.42 + liftY, L.rTorsoZ * 0.82]
        ];
        const armGeo = makeTaperedTube(armPts, [L.rArm * 0.95, L.rArm * 0.90, L.rArm * 1.08], 12, 12);
        animGroup.add(markNamedPart(makeMesh(`bear_arm_${side}`, armGeo, matPlush)));
        armGeo.dispose();

        const pawGeo = makeSmoothBlob(L.rArm * 1.10, { wSeg: 10, hSeg: 8, amp: 0.02, freq: 2.2, scaleX: 0.95, scaleY: 0.95, scaleZ: 1.05, seed: side === 'l' ? 31 : 32 });
        const pawMesh = makeMesh(`bear_hand_${side}`, pawGeo, matPlush);
        pawMesh.position.set(armPts[2][0], armPts[2][1], armPts[2][2] + 0.006 * S);
        animGroup.add(pawMesh);
        pawGeo.dispose();

        const cuffRingGeo = makeLatheProfile([
            [L.rArm * 0.88, 0], [L.rArm * 1.04, 0.003 * S], [L.rArm * 1.04, 0.008 * S], [L.rArm * 0.88, 0.010 * S]
        ], 12);
        const cuffMesh = makeMesh(`bear_wrist_seam_${side}`, cuffRingGeo, matThread);
        cuffMesh.position.set(armPts[1][0] * 0.55 + armPts[2][0] * 0.45, armPts[1][1] * 0.55 + armPts[2][1] * 0.45, armPts[1][2] * 0.55 + armPts[2][2] * 0.45);
        cuffMesh.rotation.set(0.75, sgn * 0.25, -sgn * 0.45);
        animGroup.add(cuffMesh);
        cuffRingGeo.dispose();
    }

    // --- 5. Head Pivot & Sculpted Teddy Head ---
    const headPivot = mountPivotAtLocal('head_pivot', animGroup, [0, L.neckY, 0.008 * S], {
        role: 'head_look', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 22], y: [-35, 35], z: [-18, 18] }
    });
    const headHost = makeOffsetGroup(headPivot, 'head_tilt_offset', { rot: [0.04, -0.05, 0.085] });

    const headCenterY = L.rHead * 0.84;
    const headGeo = makeSmoothBlob(L.rHead, {
        wSeg: 20, hSeg: 16, amp: 0.022, freq: 2.1, scaleX: 1.08, scaleY: 0.96, scaleZ: 0.98, seed: 11
    });
    const headMesh = markNamedPart(makeMesh('bear_head', headGeo, matPlush));
    headMesh.position.set(0, headCenterY, 0);
    headHost.add(headMesh);
    headGeo.dispose();

    // Forehead-to-crown sagittal stitched seam + cross-stitches (top_down & front_34 detail)
    const crownSeamPts = [];
    for (let k = 0; k <= 8; k++) {
        const ang = -0.35 + (k / 8) * (Math.PI * 1.15);
        crownSeamPts.push([0, headCenterY + Math.sin(ang) * L.rHead * 0.97, Math.cos(ang) * L.rHead * 0.99]);
    }
    const crownSeamGeo = makeTaperedTube(crownSeamPts, L.rStitch * 0.92, 14, 6);
    headHost.add(makeMesh('bear_crown_seam', crownSeamGeo, matThread));
    crownSeamGeo.dispose();

    for (let k = 1; k <= 5; k++) {
        const ang = 0.20 + k * 0.42;
        const st = makeMesh(`bear_crown_stitch_${k}`, dashGeo, matThread);
        st.position.set(0, headCenterY + Math.sin(ang) * L.rHead * 0.98, Math.cos(ang) * L.rHead * 1.00);
        st.rotation.set(-ang + Math.PI * 0.5, 0, (k % 2 === 0 ? 0.16 : -0.16));
        headHost.add(st);
    }

    // Round Bear Ears (right ear slightly droopier for plush charm)
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const droop = side === 'r' ? 0.14 : 0.0;
        const earPos = [sgn * L.rHead * 0.74, headCenterY + L.rHead * (0.68 - droop * 0.35), -L.rHead * 0.06];
        const earGeo = makeSmoothBlob(L.rEar, {
            wSeg: 12, hSeg: 10, amp: 0.02, freq: 2.4, scaleX: 1.04, scaleY: 1.0, scaleZ: 0.48, seed: side === 'l' ? 41 : 42
        });
        const earMesh = markNamedPart(makeMesh(`bear_ear_${side}`, earGeo, matPlush));
        earMesh.position.set(earPos[0], earPos[1], earPos[2]);
        earMesh.rotation.set(0.08, -sgn * 0.18, -sgn * (0.42 + droop));
        headHost.add(earMesh);
        earGeo.dispose();

        const innerEarGeo = makeSmoothBlob(L.rEar * 0.62, {
            wSeg: 10, hSeg: 8, amp: 0.015, freq: 2.0, scaleX: 1.0, scaleY: 0.96, scaleZ: 0.34, seed: side === 'l' ? 43 : 44
        });
        const innerEarMesh = makeMesh(`bear_ear_inner_${side}`, innerEarGeo, matMuzzle);
        innerEarMesh.position.set(earPos[0] - sgn * 0.002 * S, earPos[1] - 0.002 * S, earPos[2] + L.rEar * 0.34);
        innerEarMesh.rotation.set(0.08, -sgn * 0.18, -sgn * (0.42 + droop));
        headHost.add(innerEarMesh);
        innerEarGeo.dispose();
    }

    // Plump Muzzle, Glossy Nose & Stitched Smile
    const muzzleGeo = makeSmoothBlob(L.rHead * 0.39, {
        wSeg: 14, hSeg: 12, amp: 0.015, freq: 2.0, scaleX: 1.15, scaleY: 0.84, scaleZ: 0.78, seed: 15
    });
    const muzzleMesh = markNamedPart(makeMesh('bear_muzzle', muzzleGeo, matMuzzle));
    muzzleMesh.position.set(0, headCenterY - L.rHead * 0.18, L.rHead * 0.78);
    headHost.add(muzzleMesh);
    muzzleGeo.dispose();

    const noseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rHead * 0.25, L.rHead * 0.18, L.rHead * 0.14, L.rHead * 0.06, 2, 2.3, 1.18));
    const noseMesh = markNamedPart(makeMesh('bear_nose', noseGeo, matButton));
    noseMesh.position.set(0, headCenterY - L.rHead * 0.06, L.rHead * 1.05);
    noseMesh.rotation.x = 0.16;
    headHost.add(noseMesh);
    noseGeo.dispose();

    const philtrumGeo = makeTaperedTube([
        [0, headCenterY - L.rHead * 0.14, L.rHead * 1.07],
        [0, headCenterY - L.rHead * 0.27, L.rHead * 1.08]
    ], L.rStitch * 0.95, 6, 6);
    headHost.add(makeMesh('bear_philtrum_stitch', philtrumGeo, matThread));
    philtrumGeo.dispose();

    const smileGeo = makeTaperedTube([
        [-L.rHead * 0.17, headCenterY - L.rHead * 0.23, L.rHead * 1.02],
        [-L.rHead * 0.08, headCenterY - L.rHead * 0.29, L.rHead * 1.07],
        [0, headCenterY - L.rHead * 0.26, L.rHead * 1.08],
        [L.rHead * 0.08, headCenterY - L.rHead * 0.29, L.rHead * 1.07],
        [L.rHead * 0.17, headCenterY - L.rHead * 0.23, L.rHead * 1.02]
    ], L.rStitch * 0.92, 12, 6);
    headHost.add(makeMesh('bear_stitched_smile', smileGeo, matThread));
    smileGeo.dispose();

    // Eyes: Left is always a 4-hole glossy stitched button; Right is X-stitch or matching button
    const btnGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rButton, 0], [L.rButton, 0.0055 * S],
        [L.rButton * 0.72, 0.0068 * S], [L.rButton * 0.62, 0.0040 * S], [0, 0.0040 * S]
    ], 16));
    const btnThreadGeo = makeRoundedBox(L.rButton * 0.82, L.rStitch * 1.15, L.rStitch * 1.15, L.rStitch * 0.4, 1, 2.2);

    const eyeSides = hasButtonEyeMissing ? [['l', 1]] : [['l', 1], ['r', -1]];
    for (const [side, sgn] of eyeSides) {
        const eyeGroup = new THREE.Group();
        eyeGroup.position.set(sgn * L.rHead * 0.39, headCenterY + L.rHead * 0.17, L.rHead * 0.88);
        eyeGroup.rotation.set(-0.14, sgn * 0.38, 0);
        const btnMesh = markNamedPart(makeMesh(`bear_button_eye_${side}`, btnGeo, matButton));
        btnMesh.rotation.x = Math.PI * 0.5;
        eyeGroup.add(btnMesh);
        for (const [ti, rz] of [[1, Math.PI * 0.25], [2, -Math.PI * 0.25]]) {
            const bt = makeMesh(`bear_button_thread_${side}_${ti}`, btnThreadGeo, matThread);
            bt.position.set(0, 0, 0.0055 * S);
            bt.rotation.z = rz;
            eyeGroup.add(bt);
        }
        headHost.add(eyeGroup);
    }
    btnGeo.dispose();
    btnThreadGeo.dispose();

    if (hasButtonEyeMissing) {
        const xEyeGroup = new THREE.Group();
        xEyeGroup.position.set(-L.rHead * 0.39, headCenterY + L.rHead * 0.17, L.rHead * 0.89);
        xEyeGroup.rotation.set(-0.14, -0.38, 0);
        const xBarGeo = makeRoundedBox(L.rButton * 1.85, L.rStitch * 1.8, L.rStitch * 1.6, L.rStitch * 0.6, 1, 2.2);
        for (const [xi, rz] of [[1, Math.PI * 0.24], [2, -Math.PI * 0.26]]) {
            const xb = markNamedPart(makeMesh(`bear_x_stitch_eye_${xi}`, xBarGeo, matThread));
            xb.position.set(0, 0, (xi === 1 ? 0.001 : 0.0032) * S);
            xb.rotation.z = rz;
            xEyeGroup.add(xb);
        }
        headHost.add(xEyeGroup);
        xBarGeo.dispose();
    }

    // --- 6. Patchwork Fabric Patches & Neck Ribbon Bow Tie (Structure Knob) ---
    if (hasPatchworkAndBow) {
        // Neck ribbon collar + puffed bow tie + tails
        const collarPts = [];
        for (let k = 0; k <= 14; k++) {
            const a = (k / 14) * Math.PI * 2;
            collarPts.push([Math.sin(a) * L.rTorsoX * 0.60, L.neckY - 0.006 * S, Math.cos(a) * L.rTorsoZ * 0.60]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.0085 * S, 16, 6, { profile: 'strap', closed: true });
        animGroup.add(makeMesh('bear_ribbon_collar', collarGeo, matPatch));
        collarGeo.dispose();

        const knotMesh = markNamedPart(makeMesh('bear_bow_knot', makeRoundedBox(0.022 * S, 0.020 * S, 0.018 * S, 0.005 * S, 2, 2.4), matPatch));
        knotMesh.position.set(0, L.neckY - 0.008 * S, L.rTorsoZ * 0.66);
        animGroup.add(knotMesh);

        const bowLoopGeo = makeRoundedBox(0.044 * S, 0.028 * S, 0.014 * S, 0.006 * S, 2, 2.4, 0.85);
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const loop = makeMesh(`bear_bow_loop_${side}`, bowLoopGeo, matPatch);
            loop.position.set(sgn * 0.028 * S, L.neckY - 0.006 * S, L.rTorsoZ * 0.64);
            loop.rotation.set(0.06, -sgn * 0.28, sgn * 0.16);
            animGroup.add(loop);

            const tailPts = [
                [sgn * 0.008 * S, L.neckY - 0.016 * S, L.rTorsoZ * 0.68],
                [sgn * 0.020 * S, L.neckY - 0.042 * S, L.rTorsoZ * 0.82],
                [sgn * 0.028 * S, L.neckY - 0.068 * S, L.rTorsoZ * 0.90]
            ];
            const rTailGeo = makeTaperedTube(tailPts, [0.009 * S, 0.011 * S, 0.012 * S], 8, 6, { profile: 'ribbon', aspect: 0.35 });
            animGroup.add(makeMesh(`bear_bow_tail_${side}`, rTailGeo, matPatch));
            rTailGeo.dispose();
        }
        bowLoopGeo.dispose();

        // Forehead patchwork square + brass safety pin accent
        const headPatchGroup = new THREE.Group();
        headPatchGroup.position.set(L.rHead * 0.42, headCenterY + L.rHead * 0.48, L.rHead * 0.64);
        headPatchGroup.rotation.set(-0.48, 0.56, -0.22);
        const headPatchGeo = makeRoundedBox(0.036 * S * headScale, 0.030 * S * headScale, 0.006 * S, 0.0025 * S, 1, 2.3);
        headPatchGroup.add(markNamedPart(makeMesh('bear_forehead_patch', headPatchGeo, matPatchAlt)));
        headPatchGeo.dispose();
        for (const [pi, px, py, rz] of [
            [1, -0.016, 0.012, 0.7], [2, 0.016, 0.012, -0.7],
            [3, -0.016, -0.012, -0.7], [4, 0.016, -0.012, 0.7]
        ]) {
            const ps = makeMesh(`bear_head_patch_st_${pi}`, dashGeo, matThread);
            ps.position.set(px * S * headScale, py * S * headScale, 0.003 * S);
            ps.rotation.z = rz;
            ps.scale.setScalar(0.75);
            headPatchGroup.add(ps);
        }
        headHost.add(headPatchGroup);

        // Lower-right hip fabric patch
        const hipPatchGroup = new THREE.Group();
        hipPatchGroup.position.set(-L.rTorsoX * 0.78, L.torsoH * 0.36, L.rTorsoZ * 0.54);
        hipPatchGroup.rotation.set(0.12, -0.92, 0.16);
        const hipPatchGeo = makeRoundedBox(0.042 * S, 0.036 * S, 0.006 * S, 0.0025 * S, 1, 2.3);
        hipPatchGroup.add(markNamedPart(makeMesh('bear_hip_patch', hipPatchGeo, matPatch)));
        hipPatchGeo.dispose();
        for (const [pi, px, py, rz] of [
            [1, -0.019, 0.015, 0.65], [2, 0.019, 0.015, -0.65],
            [3, -0.019, -0.015, -0.65], [4, 0.019, -0.015, 0.65]
        ]) {
            const hs = makeMesh(`bear_hip_patch_st_${pi}`, dashGeo, matThread);
            hs.position.set(px * S, py * S, 0.003 * S);
            hs.rotation.z = rz;
            hs.scale.setScalar(0.78);
            hipPatchGroup.add(hs);
        }
        animGroup.add(hipPatchGroup);

        // Back-shoulder fabric patch + brass grommet rivet (back_34 richness)
        const backPatchGroup = new THREE.Group();
        backPatchGroup.position.set(L.rTorsoX * 0.44, L.torsoH * 0.58, -L.rTorsoZ * 0.74);
        backPatchGroup.rotation.set(-0.24, Math.PI - 0.52, (rand() - 0.5) * 0.12);
        const backPatchGeo = makeRoundedBox(0.040 * S, 0.034 * S, 0.006 * S, 0.0025 * S, 1, 2.3);
        backPatchGroup.add(makeMesh('bear_back_patch', backPatchGeo, matPatchAlt));
        backPatchGeo.dispose();
        const pinGeo = new THREE.TorusGeometry(0.007 * S, 0.0020 * S, 6, 12);
        const pinMesh = makeMesh('bear_back_brass_ring', pinGeo, matBrass);
        pinMesh.position.set(0.011 * S, 0.009 * S, 0.004 * S);
        backPatchGroup.add(pinMesh);
        pinGeo.dispose();
        animGroup.add(backPatchGroup);
    }

    dashGeo.dispose();

    // --- 7. Sockets & Analytical Colliders ---
    addSocket('pickup_center', animGroup, [0, L.torsoH * 0.72, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('head_top', headHost, [0, headCenterY + L.rHead * 0.96, 0], [0, 0, 0], { accepts: ['hat'] });

    addAutoCollider(animGroup, { name: 'col_bear_body', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });
    addAutoCollider(headHost, { name: 'col_bear_head', type: 'sphere', parentNode: headPivot, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}