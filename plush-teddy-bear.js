// Asset: plush_teddy_bear | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sitting heirloom plush teddy bear showcase with articulated head/ears/limbs, satin bowtie, glowing heart locket & boutique plinth.

export const meta = {
    id: 'plush_teddy_bear',
    name: 'Plush Teddy Bear',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'plush_toy', 'collectible_display'],
    sceneTags: ['plush', 'teddy_bear', 'toy', 'ecommerce', 'gift', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'honey_classic', options: ['honey_classic', 'cocoa_vintage', 'strawberry_cream', 'polar_snow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chubbiness: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.05 },
        hasBowtie: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Honey Teddy', values: { colorway: 'honey_classic', accentColor: '', chubbiness: 1.0, hasBowtie: true, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Polar Cub', values: { colorway: 'polar_snow', accentColor: '', chubbiness: 0.88, hasBowtie: false, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Jumbo Vintage Bear', values: { colorway: 'cocoa_vintage', accentColor: '', chubbiness: 1.18, hasBowtie: true, hasPedestal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Bedside Nightlight Teddy', values: { colorway: 'honey_classic', accentColor: '#FF9E2C', chubbiness: 1.05, hasBowtie: true, hasPedestal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Berry Floor Plushie', values: { colorway: 'strawberry_cream', accentColor: '#FF5C8A', chubbiness: 1.1, hasBowtie: true, hasPedestal: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['plush_bunny_doll', 'wooden_rocking_horse', 'ceramic_piggy_bank', 'gift_box_ribbon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeTaperedTube,
        buildStylizedEye, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['honey_classic', 'cocoa_vintage', 'strawberry_cream', 'polar_snow'], 'honey_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chubbiness = clamp(options.chubbiness, 0.88, 1.18, 1.0);
    const hasBowtie = options.hasBowtie !== undefined ? Boolean(options.hasBowtie) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, chubbiness, hasBowtie, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        honey_classic: { fur: '#C68B59', cream: '#F7E7CE', ribbon: '#C93B4B', nose: '#3B261C', blush: '#F4978E', plinth: '#5C3D2E', brass: '#D4A24C', glow: '#FF9E2C' },
        cocoa_vintage: { fur: '#7A5238', cream: '#EED9BC', ribbon: '#2F6FD6', nose: '#261812', blush: '#E58F84', plinth: '#3E2B22', brass: '#D4A24C', glow: '#FFB84D' },
        strawberry_cream: { fur: '#E89EB0', cream: '#FFF4EC', ribbon: '#B8335A', nose: '#4A252C', blush: '#FF758F', plinth: '#6B4250', brass: '#E0B462', glow: '#FF5C8A' },
        polar_snow: { fur: '#EAEFF5', cream: '#FFFFFF', ribbon: '#2F7EC2', nose: '#2A323D', blush: '#F6A5B0', plinth: '#384657', brass: '#C7D2DE', glow: '#4CC9F0' }
    };
    const pal = PALETTES[colorway] || PALETTES.honey_classic;
    const ribbonHex = resolveHex(accentColor, pal.ribbon);
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        chubbiness,
        hasBowtie,
        hasPedestal,
        plinthH: 0.14 * S,
        rPlinth: 0.41 * S,
        seatY: hasPedestal ? 0.128 * S : 0,
        bodyH: 0.46 * S,
        rBody: 0.225 * S * chubbiness,
        rHead: 0.235 * S * (0.94 + 0.06 * chubbiness),
        rSnout: 0.098 * S * (0.95 + 0.05 * chubbiness),
        rEar: 0.088 * S,
        rEye: 0.028 * S,
        armLen: 0.29 * S,
        rArm: 0.072 * S * chubbiness,
        legLen: 0.28 * S,
        rLeg: 0.084 * S * chubbiness,
        rFoot: 0.096 * S * chubbiness,
        rTail: 0.068 * S
    });

    const matFur = makeMat('mat_teddy_fur', 'primary_surface', {
        color: pal.fur, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matCream = makeMat('mat_teddy_cream', 'secondary_trim', {
        color: pal.cream, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matRibbon = makeMat('mat_teddy_ribbon', 'cloth_accent', {
        color: ribbonHex, roughness: 0.42, metalness: 0.06, microKind: 'cloth_fold'
    });
    const matNose = makeMat('mat_teddy_nose', 'glass_clear', {
        color: pal.nose, roughness: 0.12, metalness: 0.10, hdrClearcoat: 0.85
    });
    const matStitch = makeMat('mat_teddy_stitch', 'secondary_trim', {
        color: pal.nose, roughness: 0.78, metalness: 0.02
    });
    const matBlush = makeMat('mat_teddy_blush', 'organic_skin', {
        color: pal.blush, roughness: 0.82, metalness: 0.0
    });
    const matBrass = makeMat('mat_teddy_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_teddy_plinth', 'wood_natural', {
        color: pal.plinth, roughness: 0.74, metalness: 0.04, microKind: 'wood'
    });
    const matTag = makeMat('mat_teddy_tag', 'cloth_accent', {
        color: '#FFF8EC', roughness: 0.48, metalness: 0.04
    });
    const matGlow = makeMat('mat_teddy_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.honey_classic;
        const rib = rHex(applied.accentColor, p.ribbon);
        const glw = rHex(applied.accentColor, p.glow);
        if (matByName.mat_teddy_fur) matByName.mat_teddy_fur.color.set(p.fur);
        if (matByName.mat_teddy_cream) matByName.mat_teddy_cream.color.set(p.cream);
        if (matByName.mat_teddy_ribbon) matByName.mat_teddy_ribbon.color.set(rib);
        if (matByName.mat_teddy_nose) matByName.mat_teddy_nose.color.set(p.nose);
        if (matByName.mat_teddy_stitch) matByName.mat_teddy_stitch.color.set(p.nose);
        if (matByName.mat_teddy_blush) matByName.mat_teddy_blush.color.set(p.blush);
        if (matByName.mat_teddy_brass) matByName.mat_teddy_brass.color.set(p.brass);
        if (matByName.mat_teddy_plinth) matByName.mat_teddy_plinth.color.set(p.plinth);
        if (matByName.mat_teddy_glow) {
            matByName.mat_teddy_glow.color.set(glw);
            setDayEmissive(matByName.mat_teddy_glow, glw, 0.22);
            setNightEmissive(matByName.mat_teddy_glow, glw, 1.40);
        }
    });

    // 1. Optional Boutique Display Plinth + Brass Name Plaque
    if (L.hasPedestal) {
        const plinthPairs = [
            [0, 0],
            [L.rPlinth, 0],
            [L.rPlinth, 0.022 * S],
            [L.rPlinth * 0.95, 0.042 * S],
            [L.rPlinth * 0.93, L.plinthH - 0.028 * S],
            [L.rPlinth * 0.97, L.plinthH - 0.012 * S],
            [L.rPlinth * 0.91, L.plinthH],
            [0, L.plinthH]
        ];
        const plinth = markNamedPart(makeMesh('teddy_plinth', makeLatheProfile(plinthPairs, lodSeg(28, 16)), matPlinth));
        animGroup.add(plinth);

        const trimRingGeo = new THREE.TorusGeometry(L.rPlinth * 0.945, 0.010 * S, 8, lodSeg(28, 16));
        const trimRing = makeMesh('teddy_plinth_brass_ring', trimRingGeo, matBrass);
        trimRing.rotation.x = Math.PI * 0.5;
        trimRing.position.set(0, L.plinthH - 0.024 * S, 0);
        animGroup.add(trimRing);
        trimRingGeo.dispose();

        const cushionPad = makeMesh('teddy_plinth_velvet_pad', makeLatheProfile([
            [0, 0], [L.rPlinth * 0.85, 0], [L.rPlinth * 0.84, 0.014 * S], [L.rPlinth * 0.78, 0.020 * S], [0, 0.020 * S]
        ], lodSeg(24, 14)), matRibbon);
        cushionPad.position.set(0, L.plinthH - 0.004 * S, 0);
        animGroup.add(cushionPad);

        const footGeo = makeRoundedBox(0.068 * S, 0.020 * S, 0.068 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const foot = makeMesh(`teddy_plinth_foot_${i}`, footGeo, matBrass);
            foot.position.set(Math.cos(ang) * L.rPlinth * 0.76, 0.010 * S, Math.sin(ang) * L.rPlinth * 0.76);
            animGroup.add(foot);
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh('teddy_plaque_bezel', makeRoundedBox(0.28 * S, 0.082 * S, 0.036 * S, 0.010 * S, 2, 2.5), matBrass));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.014 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_teddy_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#231915';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.brass;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 42px Georgia, serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('HEIRLOOM TEDDY', w * 0.5, h * 0.42, w - 64);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText('EDITION NO. 01', w * 0.5, h * 0.74, w - 80);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
            nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
        });
        mountSurfaceDecal('teddy_plaque_face', plaqueHousing, matPlaque, [0.236 * S, 0.058 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 2. Primary Sitting Body Root Pivot (Zeroed Rest Pose)
    const bodyPivot = markNamedPart(mountPivotAtLocal('body_pivot', animGroup, [0, L.seatY, 0], {
        role: 'torso_sway', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 12], y: [-18, 18], z: [-12, 12] }
    }));

    const torsoPairs = [
        [0, 0],
        [L.rBody * 0.62, 0.006 * S],
        [L.rBody * 0.94, 0.065 * S],
        [L.rBody * 1.04, 0.160 * S],
        [L.rBody * 0.98, 0.265 * S],
        [L.rBody * 0.85, 0.355 * S],
        [L.rBody * 0.62, 0.425 * S],
        [L.rBody * 0.40, L.bodyH],
        [0, L.bodyH]
    ];
    const torsoMesh = markNamedPart(makeMesh('teddy_torso', makeLatheProfile(torsoPairs, lodSeg(24, 16), [1.0, 1.0, 0.92]), matFur));
    bodyPivot.add(torsoMesh);

    const bellyPatch = makeMesh('teddy_belly_patch', makeSmoothBlob(L.rBody * 0.62, {
        wSeg: lodSeg(18, 12), hSeg: lodSeg(14, 10), amp: 0.015, scaleX: 0.98, scaleY: 1.18, scaleZ: 0.46, seed: 11
    }), matCream);
    bellyPatch.position.set(0, L.bodyH * 0.43, L.rBody * 0.60);
    bodyPivot.add(bellyPatch);

    // Hero Asymmetry: Sewn Heart Patch on Left Upper Chest
    const heartPts = [
        [0, -0.044 * S], [0.036 * S, -0.010 * S], [0.046 * S, 0.018 * S],
        [0.034 * S, 0.040 * S], [0.014 * S, 0.040 * S], [0, 0.024 * S],
        [-0.014 * S, 0.040 * S], [-0.034 * S, 0.040 * S], [-0.046 * S, 0.018 * S],
        [-0.036 * S, -0.010 * S]
    ];
    const heartPatch = makeMesh('teddy_chest_patch', makeBeveledExtrude(heartPts, 0.016 * S, 0.005 * S, {
        bevelSegments: 2, cornerRadius: 0.004 * S
    }), matRibbon);
    heartPatch.position.set(L.rBody * 0.44, L.bodyH * 0.68, L.rBody * 0.66);
    heartPatch.rotation.set(-0.26, 0.56, -0.14);
    bodyPivot.add(heartPatch);

    // Back-3/4 Polish: Spine Seam, Pom-Pom Tail & Woven Wash Tag
    const backSeam = makeMesh('teddy_back_seam', makeTaperedTube([
        [0, 0.09 * S, -L.rBody * 0.87],
        [0, 0.21 * S, -L.rBody * 0.93],
        [0, 0.34 * S, -L.rBody * 0.79],
        [0, L.bodyH - 0.03 * S, -L.rBody * 0.46]
    ], 0.006 * S, 12, 6), matStitch);
    bodyPivot.add(backSeam);

    const tailMesh = markNamedPart(makeMesh('teddy_tail', makeSmoothBlob(L.rTail, {
        wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.04, scaleX: 1.04, scaleY: 0.96, scaleZ: 1.02, seed: 23
    }), matFur));
    tailMesh.position.set(0, 0.115 * S, -L.rBody * 0.87);
    bodyPivot.add(tailMesh);

    const washTag = makeMesh('teddy_wash_tag', makeRoundedBox(0.056 * S, 0.042 * S, 0.009 * S, 0.002 * S, 1, 2.2), matTag);
    washTag.position.set(-L.rBody * 0.54, 0.090 * S, -L.rBody * 0.66);
    washTag.rotation.set(0.12, -0.82, -0.16);
    bodyPivot.add(washTag);

    // Neck Bridge (embedded into torso & head)
    const neckBridge = makeMesh('teddy_neck_bridge', makeLatheProfile([
        [0, 0], [L.rBody * 0.42, 0], [L.rBody * 0.38, 0.09 * S], [0, 0.09 * S]
    ], lodSeg(16, 12)), matFur);
    neckBridge.position.set(0, L.bodyH - 0.04 * S, 0);
    bodyPivot.add(neckBridge);

    // 3. Optional Satin Bowtie + Localized Glowing Heart Locket (core_pivot)
    if (L.hasBowtie) {
        const collarPts = [];
        const rCollar = L.rBody * 0.44;
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            collarPts.push([Math.sin(a) * rCollar, L.bodyH - 0.010 * S, Math.cos(a) * rCollar * 0.94]);
        }
        const collarBand = makeMesh('teddy_bowtie_collar', makeTaperedTube(collarPts, 0.017 * S, 24, 8, {
            closed: true, profile: 'strap', aspect: 0.55
        }), matRibbon);
        bodyPivot.add(collarBand);

        const bowKnot = markNamedPart(makeMesh('teddy_bowtie_knot', makeRoundedBox(0.054 * S, 0.048 * S, 0.040 * S, 0.014 * S, 2, 2.4), matRibbon));
        bowKnot.position.set(0, L.bodyH - 0.018 * S, rCollar * 0.96 + 0.014 * S);
        bodyPivot.add(bowKnot);

        const wingPts = [
            [0, -0.018 * S], [0.095 * S, -0.052 * S], [0.112 * S, 0],
            [0.095 * S, 0.052 * S], [0, 0.018 * S]
        ];
        const wingGeo = makeBeveledExtrude(wingPts, 0.032 * S, 0.008 * S, { bevelSegments: 2, cornerRadius: 0.010 * S });
        for (const sgn of [1, -1]) {
            const wing = makeMesh(`teddy_bowtie_wing_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matRibbon);
            wing.position.set(sgn * 0.016 * S, L.bodyH - 0.018 * S, rCollar * 0.96 + 0.010 * S);
            wing.rotation.set(0.08, sgn * (0.28 + (rand() - 0.5) * 0.06), sgn === -1 ? Math.PI + 0.08 : 0.06);
            bodyPivot.add(wing);

            const ribbonTail = makeMesh(`teddy_bowtie_tail_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube([
                [sgn * 0.014 * S, L.bodyH - 0.025 * S, rCollar * 0.96 + 0.008 * S],
                [sgn * 0.048 * S, L.bodyH - 0.085 * S, L.rBody * 0.72],
                [sgn * 0.066 * S, L.bodyH - 0.145 * S, L.rBody * 0.80]
            ], [0.016 * S, 0.020 * S, 0.022 * S], 10, 6, { profile: 'ribbon', aspect: 0.35 }), matRibbon);
            bodyPivot.add(ribbonTail);
        }
        wingGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', bodyPivot, [
        0, L.bodyH - 0.046 * S, L.rBody * 0.44 + (L.hasBowtie ? 0.048 * S : 0.024 * S)
    ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-18, 18] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 0.7 }
    }));
    const locketRing = makeMesh('teddy_locket_bezel', makeBeveledExtrude(heartPts, 0.016 * S, 0.004 * S, {
        bevelSegments: 2, cornerRadius: 0.004 * S
    }), matBrass);
    locketRing.scale.set(0.76, 0.76, 1.0);
    const locketGem = makeMesh('teddy_locket_gem', makeBeveledExtrude(heartPts, 0.012 * S, 0.003 * S, {
        bevelSegments: 2, cornerRadius: 0.004 * S
    }), matGlow, false);
    locketGem.scale.set(0.56, 0.56, 1.0);
    locketGem.position.set(0, 0, 0.008 * S);
    const locketBail = makeMesh('teddy_locket_bail', new THREE.TorusGeometry(0.012 * S, 0.0035 * S, 6, 12), matBrass);
    locketBail.position.set(0, 0.032 * S, 0);
    corePivot.add(locketRing, locketGem, locketBail);

    // 4. Articulated Head, Facial Features & Ears (Zeroed Rest Pose)
    const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', bodyPivot, [0, L.bodyH + 0.008 * S, 0.010 * S], {
        role: 'head_look', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const headH = L.rHead * 1.92;
    const headPairs = [
        [0, 0],
        [L.rHead * 0.58, 0.012 * S],
        [L.rHead * 0.96, headH * 0.24],
        [L.rHead * 1.03, headH * 0.42],
        [L.rHead * 0.96, headH * 0.64],
        [L.rHead * 0.78, headH * 0.84],
        [L.rHead * 0.44, headH * 0.96],
        [0, headH]
    ];
    const headMesh = markNamedPart(makeMesh('teddy_head', makeLatheProfile(headPairs, lodSeg(24, 16), [1.06, 1.0, 0.97]), matFur));
    headPivot.add(headMesh);

    // Top-Down Polish: Crown Stitch Seam
    const crownSeam = makeMesh('teddy_crown_seam', makeTaperedTube([
        [0, headH * 0.64, L.rHead * 0.91],
        [0, headH * 0.93, L.rHead * 0.46],
        [0, headH * 1.005, 0],
        [0, headH * 0.92, -L.rHead * 0.50],
        [0, headH * 0.56, -L.rHead * 0.92]
    ], 0.005 * S, 16, 6), matStitch);
    headPivot.add(crownSeam);

    // Plush Cream Snout & Glossy Button Nose
    const snout = markNamedPart(makeMesh('teddy_snout', makeSmoothBlob(L.rSnout, {
        wSeg: lodSeg(18, 12), hSeg: lodSeg(14, 10), amp: 0.015, scaleX: 1.22, scaleY: 0.88, scaleZ: 0.90, seed: 31
    }), matCream));
    snout.position.set(0, headH * 0.36, L.rHead * 0.78);
    headPivot.add(snout);

    const nose = markNamedPart(makeMesh('teddy_nose', makeSmoothBlob(0.036 * S, {
        wSeg: 14, hSeg: 10, amp: 0.01, scaleX: 1.32, scaleY: 0.88, scaleZ: 0.74, seed: 37
    }), matNose));
    nose.position.set(0, headH * 0.415, L.rHead * 0.78 + L.rSnout * 0.84);
    headPivot.add(nose);

    const smileZ = L.rHead * 0.78 + L.rSnout * 0.84;
    const philtrum = makeMesh('teddy_philtrum', makeTaperedTube([
        [0, headH * 0.395, smileZ - 0.006 * S],
        [0, headH * 0.330, smileZ + 0.002 * S]
    ], 0.005 * S, 6, 6), matStitch);
    headPivot.add(philtrum);

    for (const sgn of [1, -1]) {
        const smileArc = makeMesh(`teddy_smile_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube([
            [0, headH * 0.330, smileZ + 0.002 * S],
            [sgn * 0.022 * S, headH * 0.312, smileZ - 0.004 * S],
            [sgn * 0.044 * S, headH * 0.334, smileZ - 0.018 * S]
        ], 0.0048 * S, 8, 6), matStitch);
        headPivot.add(smileArc);

        const eyeRes = buildStylizedEye(`teddy_eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: pal.nose, scleraColor: '#1B1410',
            pupilShape: 'round', highlightStyle: 'anime_dual', depthScale: 0.82, showLash: false
        });
        eyeRes.group.position.set(sgn * L.rHead * 0.41, headH * 0.54, L.rHead * 0.81);
        eyeRes.group.rotation.set(-0.08, sgn * 0.28, 0);
        headPivot.add(eyeRes.group);

        const brow = makeMesh(`teddy_brow_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube([
            [sgn * L.rHead * 0.28, headH * 0.67, L.rHead * 0.81],
            [sgn * L.rHead * 0.40, headH * 0.695, L.rHead * 0.78],
            [sgn * L.rHead * 0.50, headH * 0.665, L.rHead * 0.72]
        ], 0.005 * S, 6, 6), matStitch);
        headPivot.add(brow);

        const blush = makeMesh(`teddy_blush_${sgn > 0 ? 'l' : 'r'}`, makeSmoothBlob(0.032 * S, {
            wSeg: 10, hSeg: 8, amp: 0.01, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.36, seed: 41 + sgn
        }), matBlush);
        blush.position.set(sgn * L.rHead * 0.58, headH * 0.40, L.rHead * 0.74);
        blush.rotation.set(0, sgn * 0.54, 0);
        headPivot.add(blush);

        // Articulated Plush Ears (Zeroed Pivot + Offset Group for Micro-Tilt)
        const earPivot = markNamedPart(mountPivotAtLocal(`ear_${sgn > 0 ? 'l' : 'r'}_pivot`, headPivot, [
            sgn * L.rHead * 0.72, headH * 0.80, -0.012 * S
        ], {
            role: 'ear_wiggle', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-16, 16] }
        }));
        const earOffset = makeOffsetGroup(earPivot, `ear_${sgn > 0 ? 'l' : 'r'}_offset`, {
            rot: [0.06, sgn * 0.14, sgn * (-0.52 + (sgn > 0 ? 0.06 : 0))]
        });
        const earOuter = makeMesh(`teddy_ear_outer_${sgn > 0 ? 'l' : 'r'}`, makeSmoothBlob(L.rEar, {
            wSeg: lodSeg(14, 10), hSeg: lodSeg(12, 8), amp: 0.02, scaleX: 1.04, scaleY: 0.98, scaleZ: 0.56, seed: 53 + sgn
        }), matFur);
        earOuter.position.set(0, L.rEar * 0.44, 0);
        const earInner = makeMesh(`teddy_ear_inner_${sgn > 0 ? 'l' : 'r'}`, makeSmoothBlob(L.rEar * 0.64, {
            wSeg: 12, hSeg: 10, amp: 0.01, scaleX: 1.0, scaleY: 0.96, scaleZ: 0.34, seed: 59 + sgn
        }), matCream);
        earInner.position.set(0, L.rEar * 0.42, L.rEar * 0.28);
        earOffset.add(earOuter, earInner);
    }

    // 5. Articulated Plush Arms (Zeroed Pivots + Offset Pose)
    const armPairs = [
        [0, 0.04 * S],
        [L.rArm * 0.92, 0.025 * S],
        [L.rArm * 0.96, -0.04 * S],
        [L.rArm * 0.88, -L.armLen * 0.55],
        [L.rArm * 1.04, -L.armLen * 0.86],
        [L.rArm * 0.82, -L.armLen * 0.98],
        [0, -L.armLen]
    ];
    const armGeo = makeLatheProfile(armPairs, lodSeg(16, 12), [0.96, 1.0, 1.04]);
    const wristGeo = new THREE.TorusGeometry(L.rArm * 0.86, 0.0055 * S, 6, 16);
    for (const sgn of [1, -1]) {
        const armPivot = markNamedPart(mountPivotAtLocal(`arm_${sgn > 0 ? 'l' : 'r'}_pivot`, bodyPivot, [
            sgn * L.rBody * 0.75, L.bodyH * 0.74, 0.025 * S
        ], {
            role: 'arm_wave', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-65, 45], z: sgn > 0 ? [-15, 45] : [-45, 15] }
        }));
        const armOffset = makeOffsetGroup(armPivot, `arm_${sgn > 0 ? 'l' : 'r'}_offset`, {
            rot: [-0.46, sgn * 0.16, sgn * 0.42]
        });
        const armMesh = makeMesh(`teddy_arm_${sgn > 0 ? 'l' : 'r'}`, armGeo, matFur);
        const wristRing = makeMesh(`teddy_wrist_seam_${sgn > 0 ? 'l' : 'r'}`, wristGeo, matStitch);
        wristRing.rotation.x = Math.PI * 0.5;
        wristRing.position.set(0, -L.armLen * 0.68, 0);
        const palmPad = makeMesh(`teddy_palm_pad_${sgn > 0 ? 'l' : 'r'}`, makeSmoothBlob(L.rArm * 0.56, {
            wSeg: 10, hSeg: 8, amp: 0.01, scaleX: 0.45, scaleY: 1.05, scaleZ: 0.88, seed: 71 + sgn
        }), matCream);
        palmPad.position.set(-sgn * L.rArm * 0.76, -L.armLen * 0.85, 0.012 * S);
        armOffset.add(armMesh, wristRing, palmPad);
    }
    armGeo.dispose();
    wristGeo.dispose();

    // 6. Articulated Seated Plush Legs & Toe-Bean Feet (Zeroed Pivots + Offset Pose)
    const legPairs = [
        [0, 0.045 * S],
        [L.rLeg * 0.96, 0.025 * S],
        [L.rLeg * 1.04, -0.05 * S],
        [L.rLeg * 0.94, -L.legLen * 0.62],
        [L.rLeg * 0.86, -L.legLen],
        [0, -L.legLen - 0.01 * S]
    ];
    const legGeo = makeLatheProfile(legPairs, lodSeg(16, 12));
    const footGeo = makeSmoothBlob(L.rFoot, {
        wSeg: lodSeg(16, 12), hSeg: lodSeg(12, 10), amp: 0.02, scaleX: 0.96, scaleY: 0.74, scaleZ: 1.32, seed: 83
    });
    const soleGeo = makeSmoothBlob(L.rFoot * 0.76, {
        wSeg: 12, hSeg: 10, amp: 0.01, scaleX: 0.92, scaleY: 0.24, scaleZ: 1.24, seed: 89
    });
    const beanGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);

    for (const sgn of [1, -1]) {
        const legPivot = markNamedPart(mountPivotAtLocal(`leg_${sgn > 0 ? 'l' : 'r'}_pivot`, bodyPivot, [
            sgn * L.rBody * 0.54, 0.105 * S, L.rBody * 0.36
        ], {
            role: 'leg_kick', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-24, 24], y: [-20, 20] }
        }));
        const legOffset = makeOffsetGroup(legPivot, `leg_${sgn > 0 ? 'l' : 'r'}_offset`, {
            rot: [-1.52, sgn * 0.36, 0]
        });
        const legMesh = makeMesh(`teddy_leg_${sgn > 0 ? 'l' : 'r'}`, legGeo, matFur);
        const footMesh = makeMesh(`teddy_foot_${sgn > 0 ? 'l' : 'r'}`, footGeo, matFur);
        footMesh.position.set(0, -L.legLen, 0.032 * S);
        const soleMesh = makeMesh(`teddy_sole_pad_${sgn > 0 ? 'l' : 'r'}`, soleGeo, matCream);
        soleMesh.position.set(0, -L.legLen - L.rFoot * 0.62, 0.036 * S);
        legOffset.add(legMesh, footMesh, soleMesh);

        const beanOffsets = [[-0.036 * S, 0.088 * S], [0, 0.102 * S], [0.036 * S, 0.088 * S]];
        for (const [idx, [bx, bz]] of beanOffsets.entries()) {
            const bean = makeMesh(`teddy_toe_bean_${sgn > 0 ? 'l' : 'r'}_${idx}`, beanGeo, matRibbon);
            bean.scale.set(1.0, 0.42, 1.15);
            bean.position.set(bx, -L.legLen - L.rFoot * 0.76, bz);
            legOffset.add(bean);
        }
    }
    legGeo.dispose();
    footGeo.dispose();
    soleGeo.dispose();
    beanGeo.dispose();

    // 7. Standard Sockets & Analytical Colliders
    addSocket('label_anchor', animGroup, [0, L.seatY + L.bodyH + headH + 0.16 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addSocket('head_top', headPivot, [0, headH - 0.010 * S, 0], [0, 0, 0], {
        accepts: ['hat']
    });

    addAutoCollider(torsoMesh, { name: 'col_teddy_body', type: 'capsule', parentNode: bodyPivot, layer: 'prop' });
    addAutoCollider(headMesh, { name: 'col_teddy_head', type: 'sphere', parentNode: headPivot, layer: 'prop' });
    if (L.hasPedestal) {
        addAutoCollider(animGroup, { name: 'col_teddy_display', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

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