// Asset: cozy_teddy_bear | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Seated collectible plush teddy bear with articulated head/arms, satin bow tie, stitched heart patch, nightlight star charm, and optional wooden display plinth.

export const meta = {
    id: 'cozy_teddy_bear',
    name: 'Cozy Plush Teddy Bear',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'plush_collectible', 'gift_display'],
    sceneTags: ['teddy_bear', 'plush', 'toy', 'collectible', 'ecommerce', 'gift', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_honey', options: ['classic_honey', 'cocoa_mocha', 'cream_vanilla', 'berry_blush'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chubbiness: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.15, step: 0.03 },
        hasBowAndHeart: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Honey Bear', values: { colorway: 'classic_honey', accentColor: '', chubbiness: 1.0, hasBowAndHeart: true, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Cream Cub', values: { colorway: 'cream_vanilla', accentColor: '', chubbiness: 0.88, hasBowAndHeart: false, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Mocha Collector', values: { colorway: 'cocoa_mocha', accentColor: '', chubbiness: 1.15, hasBowAndHeart: true, hasPedestal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Bedtime Starlight Bear', values: { colorway: 'classic_honey', accentColor: '#FF9E2C', chubbiness: 1.03, hasBowAndHeart: true, hasPedestal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Berry Plush No-Plinth', values: { colorway: 'berry_blush', accentColor: '#FF3B6B', chubbiness: 1.06, hasBowAndHeart: true, hasPedestal: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['plush_gift_box', 'nursery_nightlight_lamp', 'wooden_rocking_horse', 'collectible_display_dome'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeTaperedTube,
        makeBeveledExtrude, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_honey', 'cocoa_mocha', 'cream_vanilla', 'berry_blush'], 'classic_honey');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chubbiness = clamp(options.chubbiness, 0.88, 1.15, 1.0);
    const hasBowAndHeart = options.hasBowAndHeart !== undefined ? Boolean(options.hasBowAndHeart) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.18, 1.0);

    setAppliedOptions({ colorway, accentColor, chubbiness, hasBowAndHeart, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        classic_honey: { fur: '#B57B45', muzzle: '#F2DFC4', ribbon: '#C93B4B', stitch: '#3B2316', blush: '#F48C84', wood: '#6E4726', cushion: '#5C2C36', glow: '#FF9E2C' },
        cocoa_mocha: { fur: '#6B442A', muzzle: '#E6CFAF', ribbon: '#2F6FD6', stitch: '#26160D', blush: '#E8857A', wood: '#5A3A22', cushion: '#2B3A4E', glow: '#FFD166' },
        cream_vanilla: { fur: '#E8D8C3', muzzle: '#FFF6E5', ribbon: '#3B8C5A', stitch: '#4A3122', blush: '#FF9A92', wood: '#9C6B3F', cushion: '#365846', glow: '#FFAE42' },
        berry_blush: { fur: '#D98A9C', muzzle: '#FCE8EC', ribbon: '#8E3B6E', stitch: '#3D1E2E', blush: '#FF708D', wood: '#7D5035', cushion: '#542A45', glow: '#FF6B9E' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_honey;
    const ribbonHex = resolveHex(accentColor, pal.ribbon);
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthH = hasPedestal ? 0.145 * S : 0;
    const cushionH = hasPedestal ? 0.028 * S : 0;
    const seatY = plinthH + cushionH;
    const L = strictLayout({
        S,
        chubbiness,
        hasBowAndHeart,
        hasPedestal,
        plinthH,
        cushionH,
        seatY,
        rPlinth: 0.44 * S,
        torsoH: 0.46 * S,
        rTorsoX: 0.24 * S * chubbiness,
        rTorsoZ: 0.22 * S * chubbiness,
        rHead: 0.215 * S * (0.93 + 0.07 * chubbiness),
        rEar: 0.082 * S,
        rEye: 0.025 * S,
        rTail: 0.072 * S,
        armLen: 0.29 * S,
        rArmTop: 0.074 * S * (0.94 + 0.06 * chubbiness),
        rArmTip: 0.062 * S,
        legLen: 0.27 * S,
        rLegTop: 0.088 * S * (0.94 + 0.06 * chubbiness),
        rFoot: 0.095 * S
    });

    const matFur = makeMat('mat_teddy_fur', 'primary_surface', {
        color: pal.fur, roughness: 0.89, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold', normalScale: 0.55, aoMode: 'warm'
    });
    const matMuzzle = makeMat('mat_teddy_muzzle', 'secondary_trim', {
        color: pal.muzzle, roughness: 0.85, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold', normalScale: 0.35, aoMode: 'warm'
    });
    const matRibbon = makeMat('mat_teddy_ribbon', 'cloth_accent', {
        color: ribbonHex, roughness: 0.44, metalness: 0.06,
        microTexture: true, microKind: 'cloth_fold', normalScale: 0.25, aoMode: 'warm'
    });
    const matStitch = makeMat('mat_teddy_stitch', 'secondary_trim', {
        color: pal.stitch, roughness: 0.78, metalness: 0.03
    });
    const matBlush = makeMat('mat_teddy_blush', 'organic_skin', {
        color: pal.blush, roughness: 0.82, metalness: 0.01
    });
    const matEye = makeMat('mat_teddy_eye', 'glass_clear', {
        color: '#161110', roughness: 0.09, metalness: 0.16,
        hdrClearcoat: 0.92, hdrClearcoatRoughness: 0.06
    });
    const matCatchlight = makeMat('mat_teddy_catchlight', 'primary_surface', {
        color: '#FFFFFF', roughness: 0.08, metalness: 0.04
    });
    const matPlinthWood = makeMat('mat_teddy_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.04,
        microTexture: true, microKind: 'wood', normalScale: 0.45
    });
    const matCushion = makeMat('mat_teddy_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold', normalScale: 0.35
    });
    const matBrass = makeMat('mat_teddy_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_teddy_star_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_honey;
        const rColor = rHex(applied.accentColor, p.ribbon);
        const gColor = rHex(applied.accentColor, p.glow);
        if (matByName.mat_teddy_fur) matByName.mat_teddy_fur.color.set(p.fur);
        if (matByName.mat_teddy_muzzle) matByName.mat_teddy_muzzle.color.set(p.muzzle);
        if (matByName.mat_teddy_ribbon) matByName.mat_teddy_ribbon.color.set(rColor);
        if (matByName.mat_teddy_stitch) matByName.mat_teddy_stitch.color.set(p.stitch);
        if (matByName.mat_teddy_blush) matByName.mat_teddy_blush.color.set(p.blush);
        if (matByName.mat_teddy_wood) matByName.mat_teddy_wood.color.set(p.wood);
        if (matByName.mat_teddy_cushion) matByName.mat_teddy_cushion.color.set(p.cushion);
        if (matByName.mat_teddy_star_glow) {
            matByName.mat_teddy_star_glow.color.set(gColor);
            setDayEmissive(matByName.mat_teddy_star_glow, gColor, 0.22);
            setNightEmissive(matByName.mat_teddy_star_glow, gColor, 1.45);
        }
    });

    let plinthMesh = null;
    if (L.hasPedestal) {
        const plinthProfile = [
            [0, 0],
            [L.rPlinth * 0.96, 0],
            [L.rPlinth, 0.018 * S],
            [L.rPlinth * 0.98, 0.048 * S],
            [L.rPlinth * 0.90, 0.068 * S],
            [L.rPlinth * 0.88, 0.105 * S],
            [L.rPlinth * 0.94, 0.125 * S],
            [L.rPlinth * 0.91, L.plinthH],
            [0, L.plinthH]
        ];
        plinthMesh = markNamedPart(makeMesh('teddy_plinth_base', makeLatheProfile(plinthProfile, 28), matPlinthWood));
        animGroup.add(plinthMesh);

        const trimRingGeo = new THREE.TorusGeometry(L.rPlinth * 0.905, 0.012 * S, 8, 32);
        const trimRing = makeMesh('teddy_plinth_brass_ring', trimRingGeo, matBrass);
        trimRing.rotation.x = Math.PI * 0.5;
        trimRing.position.set(0, 0.088 * S, 0);
        animGroup.add(trimRing);
        trimRingGeo.dispose();

        const footGeo = makeRoundedBox(0.08 * S, 0.024 * S, 0.08 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const foot = makeMesh(`teddy_plinth_foot_${i + 1}`, footGeo, matBrass);
            foot.position.set(Math.cos(ang) * L.rPlinth * 0.78, 0.012 * S, Math.sin(ang) * L.rPlinth * 0.78);
            foot.rotation.y = -ang;
            animGroup.add(foot);
        }
        footGeo.dispose();

        const cushionProfile = [
            [0, 0],
            [L.rPlinth * 0.80, 0],
            [L.rPlinth * 0.82, 0.014 * S],
            [L.rPlinth * 0.76, L.cushionH + 0.008 * S],
            [L.rPlinth * 0.42, L.cushionH + 0.014 * S],
            [0, L.cushionH + 0.016 * S]
        ];
        const cushionMesh = markNamedPart(makeMesh('teddy_plinth_cushion', makeLatheProfile(cushionProfile, 24), matCushion));
        cushionMesh.position.set(0, L.plinthH - 0.008 * S, 0);
        animGroup.add(cushionMesh);

        const plaqueHousing = markNamedPart(makeMesh('teddy_plaque_bezel', makeRoundedBox(0.28 * S, 0.082 * S, 0.042 * S, 0.010 * S, 2, 2.5), matBrass));
        mountOnBounds(plaqueHousing, plinthMesh, '+z', 0.014 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_teddy_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#1E1714';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#D4A24C';
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 44px Georgia, serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('COZY BEAR', w * 0.5, h * 0.40, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 24px sans-serif';
            ctx2d.fillText('EDITION NO. 01', w * 0.5, h * 0.72, w - 64);
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
            nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
        });
        mountSurfaceDecal('teddy_plaque_face', plaqueHousing, matPlaque, [0.24 * S, 0.060 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    const torsoProfile = [
        [0, 0],
        [0.165 * S, 0.005 * S],
        [0.235 * S, 0.055 * S],
        [0.255 * S, 0.145 * S],
        [0.242 * S, 0.245 * S],
        [0.210 * S, 0.340 * S],
        [0.168 * S, 0.415 * S],
        [0.118 * S, L.torsoH - 0.015 * S],
        [0, L.torsoH]
    ];
    const torsoGeo = makeLatheProfile(torsoProfile, 24, [L.chubbiness, 1.0, L.chubbiness * 0.92]);
    const torsoMesh = markNamedPart(makeMesh('teddy_torso', torsoGeo, matFur));
    torsoMesh.position.set(0, L.seatY - 0.006 * S, 0);
    animGroup.add(torsoMesh);

    const bellyGeo = makeSmoothBlob(0.16 * S * L.chubbiness, { wSeg: 18, hSeg: 14, amp: 0.015, freq: 2.2, scaleX: 1.02, scaleY: 1.18, scaleZ: 0.42, seed: 11 });
    const bellyPatch = markNamedPart(makeMesh('teddy_belly_patch', bellyGeo, matMuzzle));
    bellyPatch.position.set(0, L.seatY + L.torsoH * 0.44, L.rTorsoZ * 0.82);
    bellyPatch.rotation.x = -0.06;
    animGroup.add(bellyPatch);

    const tailMesh = markNamedPart(makeMesh('teddy_tail_pom', makeSmoothBlob(L.rTail, { wSeg: 14, hSeg: 12, amp: 0.08, freq: 3.6, scaleX: 1.05, scaleY: 0.96, scaleZ: 1.05, seed: 23 }), matFur));
    tailMesh.position.set(0, L.seatY + 0.095 * S, -(L.rTorsoZ * 0.94));
    animGroup.add(tailMesh);

    const backSeamPts = [
        [0, L.seatY + 0.14 * S, -(L.rTorsoZ * 0.98)],
        [0, L.seatY + 0.24 * S, -(L.rTorsoZ * 0.97)],
        [0, L.seatY + 0.34 * S, -(L.rTorsoZ * 0.84)],
        [0, L.seatY + 0.41 * S, -(L.rTorsoZ * 0.68)]
    ];
    const backSeam = makeMesh('teddy_back_seam', makeTaperedTube(backSeamPts, 0.006 * S, 10, 6), matStitch);
    animGroup.add(backSeam);

    const stitchDashGeo = makeRoundedBox(0.026 * S, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.2);
    for (let i = 0; i < 3; i++) {
        const sy = L.seatY + (0.19 + i * 0.075) * S;
        const sz = -(L.rTorsoZ * (0.97 - i * 0.06));
        const dash = makeMesh(`teddy_back_stitch_${i + 1}`, stitchDashGeo, matStitch);
        dash.position.set(0, sy, sz);
        dash.rotation.z = (i % 2 === 0 ? 1 : -1) * 0.08;
        animGroup.add(dash);
    }
    stitchDashGeo.dispose();

    const careTag = markNamedPart(makeMesh('teddy_care_tag', makeRoundedBox(0.056 * S, 0.042 * S, 0.008 * S, 0.003 * S, 2, 2.4), matMuzzle));
    careTag.position.set(0.11 * S * L.chubbiness, L.seatY + 0.095 * S, -(L.rTorsoZ * 0.88));
    careTag.rotation.set(0.12, -0.45, -0.18);
    animGroup.add(careTag);

    const legSides = [
        { tag: 'l', sgn: 1, yaw: 0.42 },
        { tag: 'r', sgn: -1, yaw: -0.42 }
    ];
    for (const side of legSides) {
        const legPivot = markNamedPart(mountPivotAtLocal(`leg_${side.tag}_pivot`, animGroup, [
            side.sgn * (L.rTorsoX * 0.58),
            L.seatY + 0.095 * S,
            L.rTorsoZ * 0.36
        ], { role: 'plush_leg', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 20], y: [-18, 18] } }));
        const legOff = makeOffsetGroup(legPivot, `leg_${side.tag}_offset`, { rot: [0, side.yaw, 0] });

        const legPts = [
            [0, 0.012 * S, -0.04 * S],
            [0, 0.005 * S, L.legLen * 0.45],
            [0, -0.006 * S, L.legLen * 0.92]
        ];
        const legMesh = makeMesh(`teddy_leg_${side.tag}`, makeTaperedTube(legPts, [L.rLegTop, L.rLegTop * 0.96, L.rLegTop * 0.92], 12, 14), matFur);
        legOff.add(legMesh);

        const footMesh = markNamedPart(makeMesh(`teddy_foot_${side.tag}`, makeSmoothBlob(L.rFoot, { wSeg: 16, hSeg: 14, amp: 0.02, freq: 2.0, scaleX: 0.96, scaleY: 1.18, scaleZ: 0.62, seed: side.sgn > 0 ? 31 : 37 }), matFur));
        footMesh.position.set(0, 0.015 * S, L.legLen * 0.98);
        legOff.add(footMesh);

        const solePad = makeMesh(`teddy_sole_${side.tag}`, makeSmoothBlob(L.rFoot * 0.72, { wSeg: 14, hSeg: 12, amp: 0.01, freq: 2.0, scaleX: 0.94, scaleY: 1.16, scaleZ: 0.24, seed: 41 }), matMuzzle);
        solePad.position.set(0, 0.012 * S, L.legLen * 0.98 + L.rFoot * 0.52);
        legOff.add(solePad);

        const mainBean = makeMesh(`teddy_paw_main_${side.tag}`, makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.01, freq: 2.0, scaleX: 1.12, scaleY: 0.95, scaleZ: 0.42, seed: 43 }), matFur);
        mainBean.position.set(0, -0.018 * S, L.legLen * 0.98 + L.rFoot * 0.66);
        legOff.add(mainBean);

        const toeGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
        for (const [ti, tx] of [-0.030 * S, 0, 0.030 * S].entries()) {
            const toe = makeMesh(`teddy_toe_${side.tag}_${ti + 1}`, toeGeo, matFur);
            toe.scale.set(1.0, 1.15, 0.55);
            toe.position.set(tx, 0.036 * S + (ti === 1 ? 0.010 * S : 0), L.legLen * 0.98 + L.rFoot * 0.66);
            legOff.add(toe);
        }
        toeGeo.dispose();
    }

    const armSpecs = [
        { tag: 'l', sgn: 1, rot: [-0.52, 0.16, 0.42], limZ: [-15, 65] },
        { tag: 'r', sgn: -1, rot: [-0.36, -0.14, -0.26], limZ: [-65, 15] }
    ];
    for (const a of armSpecs) {
        const armPivot = markNamedPart(mountPivotAtLocal(`arm_${a.tag}_pivot`, animGroup, [
            a.sgn * (L.rTorsoX * 0.84),
            L.seatY + L.torsoH * 0.77,
            0.02 * S
        ], { role: 'plush_arm', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-95, 35], z: a.limZ } }));
        const armOff = makeOffsetGroup(armPivot, `arm_${a.tag}_offset`, { rot: a.rot });

        const armPts = [
            [-a.sgn * 0.025 * S, 0.01 * S, 0],
            [a.sgn * 0.028 * S, -L.armLen * 0.46, 0.032 * S],
            [a.sgn * 0.036 * S, -L.armLen * 0.94, 0.068 * S]
        ];
        const armMesh = makeMesh(`teddy_arm_${a.tag}`, makeTaperedTube(armPts, [L.rArmTop, L.rArmTop * 0.88, L.rArmTip], 12, 14), matFur);
        armOff.add(armMesh);

        const pawTip = makeMesh(`teddy_hand_${a.tag}`, makeSmoothBlob(L.rArmTip * 1.12, { wSeg: 14, hSeg: 12, amp: 0.02, freq: 2.0, scaleX: 1.0, scaleY: 1.05, scaleZ: 0.96, seed: a.sgn > 0 ? 51 : 57 }), matFur);
        pawTip.position.set(a.sgn * 0.036 * S, -L.armLen * 0.95, 0.068 * S);
        armOff.add(pawTip);

        const handPad = makeMesh(`teddy_hand_pad_${a.tag}`, makeSmoothBlob(L.rArmTip * 0.66, { wSeg: 10, hSeg: 8, amp: 0.01, freq: 2.0, scaleX: 0.42, scaleY: 0.95, scaleZ: 0.95, seed: 59 }), matMuzzle);
        handPad.position.set(a.sgn * 0.036 * S - a.sgn * L.rArmTip * 0.76, -L.armLen * 0.95, 0.068 * S);
        armOff.add(handPad);
    }

    const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', animGroup, [0, L.seatY + L.torsoH - 0.028 * S, 0.012 * S], {
        role: 'plush_head', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 24], y: [-42, 42], z: [-18, 18] }
    }));
    const headOff = makeOffsetGroup(headPivot, 'head_offset', { rot: [0.04, -0.05, 0.075] });

    const headY = L.rHead * 0.84;
    const headMesh = markNamedPart(makeMesh('teddy_head', makeSmoothBlob(L.rHead, { wSeg: 24, hSeg: 20, amp: 0.018, freq: 2.0, scaleX: 1.08, scaleY: 0.98, scaleZ: 0.96, seed: 67 }), matFur));
    headMesh.position.set(0, headY, 0);
    headOff.add(headMesh);

    const crownSeamPts = [
        [0, headY + L.rHead * 0.72, L.rHead * 0.62],
        [0, headY + L.rHead * 0.98, 0.01 * S],
        [0, headY + L.rHead * 0.65, -L.rHead * 0.72],
        [0, headY + L.rHead * 0.02, -L.rHead * 0.95]
    ];
    headOff.add(makeMesh('teddy_crown_seam', makeTaperedTube(crownSeamPts, 0.005 * S, 14, 6), matStitch));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const earGroup = new THREE.Group();
        earGroup.position.set(sgn * L.rHead * 0.76, headY + L.rHead * 0.68, -0.012 * S);
        earGroup.rotation.set(0.08, sgn * 0.14, -sgn * 0.42);

        const earOuter = makeMesh(`teddy_ear_${tag}`, makeSmoothBlob(L.rEar, { wSeg: 14, hSeg: 12, amp: 0.02, freq: 2.2, scaleX: 1.06, scaleY: 1.02, scaleZ: 0.56, seed: sgn > 0 ? 71 : 73 }), matFur);
        const earInner = makeMesh(`teddy_ear_inner_${tag}`, makeSmoothBlob(L.rEar * 0.64, { wSeg: 12, hSeg: 10, amp: 0.01, freq: 2.0, scaleX: 1.02, scaleY: 0.98, scaleZ: 0.28, seed: 79 }), matMuzzle);
        earInner.position.set(0, -0.004 * S, L.rEar * 0.36);
        earGroup.add(earOuter, earInner);
        headOff.add(earGroup);
    }

    const muzzleMesh = markNamedPart(makeMesh('teddy_muzzle', makeSmoothBlob(0.086 * S, { wSeg: 18, hSeg: 14, amp: 0.015, freq: 2.0, scaleX: 1.24, scaleY: 0.88, scaleZ: 0.88, seed: 83 }), matMuzzle));
    muzzleMesh.position.set(0, headY - L.rHead * 0.18, L.rHead * 0.84);
    headOff.add(muzzleMesh);

    const noseMesh = markNamedPart(makeMesh('teddy_nose', makeRoundedBox(0.056 * S, 0.038 * S, 0.036 * S, 0.015 * S, 2, 2.3, 1.18), matStitch));
    noseMesh.position.set(0, headY - L.rHead * 0.06, L.rHead * 0.84 + 0.066 * S);
    noseMesh.rotation.x = 0.12;
    headOff.add(noseMesh);

    const noseGloss = makeMesh('teddy_nose_gloss', new THREE.SphereGeometry(0.007 * S, 8, 6), matCatchlight, false);
    noseGloss.scale.set(1.5, 0.7, 0.5);
    noseGloss.position.set(0.010 * S, headY - L.rHead * 0.02, L.rHead * 0.84 + 0.082 * S);
    headOff.add(noseGloss);

    const philtrumPts = [
        [0, headY - L.rHead * 0.12, L.rHead * 0.84 + 0.072 * S],
        [0, headY - L.rHead * 0.25, L.rHead * 0.84 + 0.074 * S]
    ];
    headOff.add(makeMesh('teddy_mouth_stem', makeTaperedTube(philtrumPts, 0.0055 * S, 6, 6), matStitch));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const smilePts = [
            [0, headY - L.rHead * 0.25, L.rHead * 0.84 + 0.074 * S],
            [sgn * 0.022 * S, headY - L.rHead * 0.29, L.rHead * 0.84 + 0.068 * S],
            [sgn * 0.044 * S, headY - L.rHead * 0.24, L.rHead * 0.84 + 0.052 * S]
        ];
        headOff.add(makeMesh(`teddy_smile_${tag}`, makeTaperedTube(smilePts, 0.0052 * S, 8, 6), matStitch));

        const eyeMesh = markNamedPart(makeMesh(`teddy_eye_${tag}`, new THREE.SphereGeometry(L.rEye, 14, 12), matEye));
        eyeMesh.scale.set(1.0, 1.06, 0.78);
        eyeMesh.position.set(sgn * L.rHead * 0.37, headY + L.rHead * 0.11, L.rHead * 0.85);
        headOff.add(eyeMesh);

        const catchMesh = makeMesh(`teddy_eye_catch_${tag}`, new THREE.SphereGeometry(L.rEye * 0.30, 8, 6), matCatchlight, false);
        catchMesh.position.set(sgn * L.rHead * 0.37 + 0.007 * S, headY + L.rHead * 0.11 + 0.008 * S, L.rHead * 0.85 + L.rEye * 0.68);
        headOff.add(catchMesh);

        const browPts = [
            [sgn * L.rHead * 0.24, headY + L.rHead * 0.31, L.rHead * 0.82],
            [sgn * L.rHead * 0.37, headY + L.rHead * 0.34, L.rHead * 0.80],
            [sgn * L.rHead * 0.48, headY + L.rHead * 0.29, L.rHead * 0.73]
        ];
        headOff.add(makeMesh(`teddy_brow_${tag}`, makeTaperedTube(browPts, 0.006 * S, 8, 6), matStitch));

        const blushMesh = makeMesh(`teddy_blush_${tag}`, new THREE.SphereGeometry(0.032 * S, 12, 10), matBlush, false);
        blushMesh.scale.set(1.25, 0.78, 0.32);
        blushMesh.position.set(sgn * L.rHead * 0.56, headY - L.rHead * 0.08, L.rHead * 0.76);
        blushMesh.rotation.y = sgn * 0.45;
        headOff.add(blushMesh);
    }

    if (L.hasBowAndHeart) {
        const neckY = L.seatY + L.torsoH - 0.032 * S;
        const collarGeo = new THREE.TorusGeometry(0.132 * S * (0.94 + 0.06 * L.chubbiness), 0.019 * S, 10, 28);
        const collarMesh = markNamedPart(makeMesh('teddy_neck_ribbon', collarGeo, matRibbon));
        collarMesh.rotation.x = Math.PI * 0.5 + 0.08;
        collarMesh.position.set(0, neckY, 0.012 * S);
        animGroup.add(collarMesh);
        collarGeo.dispose();

        const bowZ = 0.148 * S * (0.94 + 0.06 * L.chubbiness);
        const bowKnot = markNamedPart(makeMesh('teddy_bow_knot', makeRoundedBox(0.052 * S, 0.044 * S, 0.038 * S, 0.012 * S, 2, 2.4), matRibbon));
        bowKnot.position.set(0, neckY - 0.008 * S, bowZ);
        animGroup.add(bowKnot);

        const loopPts2D = [
            [0, -0.014 * S],
            [0.085 * S, -0.046 * S],
            [0.105 * S, 0],
            [0.085 * S, 0.046 * S],
            [0, 0.014 * S]
        ];
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pts = sgn > 0 ? loopPts2D : loopPts2D.map(([x, y]) => [-x, y]).reverse();
            const loopGeo = makeBeveledExtrude(pts, 0.026 * S, 0.008 * S, { cornerRadius: 0.010 * S, bevelSegments: 2 });
            const loopMesh = makeMesh(`teddy_bow_loop_${tag}`, loopGeo, matRibbon);
            loopMesh.position.set(sgn * 0.014 * S, neckY - 0.008 * S, bowZ - 0.005 * S);
            loopMesh.rotation.set(0.08, -sgn * 0.24, sgn * 0.10);
            animGroup.add(loopMesh);

            const tailPts = [
                [sgn * 0.016 * S, neckY - 0.022 * S, bowZ],
                [sgn * 0.046 * S, neckY - 0.075 * S, bowZ + 0.022 * S],
                [sgn * 0.068 * S, neckY - 0.128 * S, bowZ + 0.034 * S]
            ];
            const tailRibbon = makeMesh(`teddy_bow_tail_${tag}`, makeTaperedTube(tailPts, [0.018 * S, 0.022 * S, 0.025 * S], 8, 8, { profile: 'ribbon', aspect: 0.28, normalHint: [0, 0, 1] }), matRibbon);
            animGroup.add(tailRibbon);
        }

        const heartPts2D = [];
        for (let i = 0; i < 20; i++) {
            const t = (i / 20) * Math.PI * 2;
            const hx = 16 * Math.pow(Math.sin(t), 3) * 0.0026 * S;
            const hy = (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 0.0026 * S;
            heartPts2D.push([hx, hy]);
        }
        const heartGeo = makeBeveledExtrude(heartPts2D, 0.014 * S, 0.005 * S, { bevelSegments: 2 });
        const heartMesh = markNamedPart(makeMesh('teddy_chest_heart', heartGeo, matRibbon));
        heartMesh.position.set(0.076 * S * L.chubbiness, L.seatY + L.torsoH * 0.56, L.rTorsoZ * 0.96);
        heartMesh.rotation.set(-0.14, 0.34, -0.16);
        animGroup.add(heartMesh);

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, neckY - 0.064 * S, bowZ + 0.026 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.7 }
        }));
        const bailGeo = new THREE.TorusGeometry(0.012 * S, 0.003 * S, 6, 16);
        const bailMesh = makeMesh('teddy_charm_bail', bailGeo, matBrass);
        bailMesh.position.set(0, 0.032 * S, 0);
        corePivot.add(bailMesh);
        bailGeo.dispose();

        const starPts2D = [];
        for (let i = 0; i < 10; i++) {
            const ang = (i * Math.PI) / 5 + Math.PI * 0.5;
            const rad = (i % 2 === 0 ? 0.034 : 0.015) * S;
            starPts2D.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
        }
        const starGeo = makeBeveledExtrude(starPts2D, 0.014 * S, 0.004 * S, { bevelSegments: 2 });
        const starMesh = markNamedPart(makeMesh('teddy_star_charm', starGeo, matGlow, false));
        corePivot.add(starMesh);
    }

    addSocket('label_anchor', animGroup, [0, L.seatY + L.torsoH + L.rHead * 1.92 + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('top_stack', headOff, [0, headY + L.rHead * 0.96, 0], [0, 0, 0], { accepts: ['hat', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_teddy_main', type: 'capsule', parentNode: animGroup, layer: 'prop' });
    if (plinthMesh) {
        addAutoCollider(plinthMesh, { name: 'col_teddy_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}