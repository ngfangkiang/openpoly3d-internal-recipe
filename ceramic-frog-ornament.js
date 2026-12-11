// Asset: ceramic_frog_ornament | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted glazed ceramic frog figurine on a lily-pad dish with optional walnut display plinth, gilded crown, and lotus blossom.
// Rig: handheld_showcase (bottom-center, auto-bottom) | Shading: hybrid vinyl_chibi glaze

export const meta = {
    id: 'ceramic_frog_ornament',
    name: 'Glazed Ceramic Frog Ornament',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'ceramic_collectible'],
    sceneTags: ['ceramic', 'frog', 'ornament', 'figurine', 'decor', 'collectible', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'celadon_jade', options: ['celadon_jade', 'kintsugi_porcelain', 'terracotta_moss'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chubbiness: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.15, step: 0.05 },
        hasCrownAndLotus: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Celadon Jade Figurine',
            values: { colorway: 'celadon_jade', accentColor: '', chubbiness: 1.0, hasCrownAndLotus: true, hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimal Terracotta Frog',
            values: { colorway: 'terracotta_moss', accentColor: '', chubbiness: 0.88, hasCrownAndLotus: false, hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Kintsugi Edition',
            values: { colorway: 'kintsugi_porcelain', accentColor: '#D4A24C', chubbiness: 1.15, hasCrownAndLotus: true, hasPedestal: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Lantern Lotus Night Glow',
            values: { colorway: 'celadon_jade', accentColor: '#FF9E2C', chubbiness: 1.05, hasCrownAndLotus: true, hasPedestal: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Gallery Porcelain Plinth',
            values: { colorway: 'kintsugi_porcelain', accentColor: '', chubbiness: 0.95, hasCrownAndLotus: false, hasPedestal: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['ceramic_cat_planter', 'porcelain_tea_caddy', 'glazed_koi_figurine', 'brass_incense_burner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeOffsetGroup, makeMat, makeMesh,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeFaceted, bakeConvexEdgeHighlight, buildStylizedEye,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['celadon_jade', 'kintsugi_porcelain', 'terracotta_moss'], 'celadon_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chubbiness = clamp(options.chubbiness, 0.88, 1.15, 1.0);
    const hasCrownAndLotus = options.hasCrownAndLotus !== undefined ? Boolean(options.hasCrownAndLotus) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, chubbiness, hasCrownAndLotus, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        celadon_jade: {
            glaze: '#6EB88D', belly: '#F6F1DF', spot: '#3B7D5A', blush: '#F4978E',
            pad: '#3F7A52', wood: '#6E4726', velvet: '#2E3B36', brass: '#D4A24C',
            petal: '#FFF3F0', iris: '#1E2A24', glow: '#FF9E2C', plaqueBg: '#1D2420'
        },
        kintsugi_porcelain: {
            glaze: '#F2EFE6', belly: '#FFFDF8', spot: '#D4A24C', blush: '#F2A29B',
            pad: '#4B6B5C', wood: '#4A3121', velvet: '#272936', brass: '#DCAD54',
            petal: '#FCE4EC', iris: '#242938', glow: '#FF9E2C', plaqueBg: '#1C1E26'
        },
        terracotta_moss: {
            glaze: '#C46D4E', belly: '#F2DEC4', spot: '#6A8F58', blush: '#E88376',
            pad: '#4F7744', wood: '#5C3D24', velvet: '#3A2E28', brass: '#C99642',
            petal: '#FFF0DC', iris: '#2B211C', glow: '#FFB347', plaqueBg: '#261D18'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.celadon_jade;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const plinthH = hasPedestal ? 0.145 * S : 0;
    const velvetH = hasPedestal ? 0.016 * S : 0;
    const padH = 0.052 * S;
    const padY = plinthH + velvetH;
    const frogSeatY = padY + padH - 0.010 * S;
    const bodyH = 0.36 * S;
    const headY = frogSeatY + bodyH * 0.86;
    const headH = 0.25 * S;

    const L = strictLayout({
        S,
        chubbiness,
        rPlinth: 0.44 * S,
        plinthH,
        velvetH,
        rPad: 0.37 * S,
        padH,
        padY,
        frogSeatY,
        bodyH,
        rBody: 0.22 * S * chubbiness,
        headW: 0.38 * S * chubbiness,
        headH,
        headD: 0.31 * S * chubbiness,
        headY,
        headZ: 0.055 * S,
        headTopY: headY + headH * 0.52,
        rEye: 0.052 * S,
        rCrown: 0.088 * S,
        crownH: 0.095 * S
    });

    const matGlaze = makeMat('mat_frog_glaze', 'primary_surface', {
        color: pal.glaze, roughness: 0.24, metalness: 0.04,
        clearcoat: 0.85, clearcoatRoughness: 0.12, hdrClearcoat: 0.90,
        aoMode: 'warm'
    });
    const matBelly = makeMat('mat_frog_belly', 'secondary_trim', {
        color: pal.belly, roughness: 0.32, metalness: 0.02,
        clearcoat: 0.60, clearcoatRoughness: 0.18, hdrClearcoat: 0.70,
        aoMode: 'warm'
    });
    const matSpot = makeMat('mat_frog_spot', 'secondary_trim', {
        color: pal.spot, roughness: 0.22, metalness: colorway === 'kintsugi_porcelain' ? 0.52 : 0.06,
        clearcoat: 0.85, clearcoatRoughness: 0.12
    });
    const matBlush = makeMat('mat_frog_blush', 'organic_skin', {
        color: pal.blush, roughness: 0.30, metalness: 0.02,
        clearcoat: 0.65, clearcoatRoughness: 0.16
    });
    const matPad = makeMat('mat_frog_pad', 'stone_mineral', {
        color: pal.pad, roughness: 0.52, metalness: 0.03,
        microKind: 'stone', normalScale: 0.35
    });
    const matWood = makeMat('mat_frog_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03,
        microKind: 'wood', normalScale: 0.45
    });
    const matVelvet = makeMat('mat_frog_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02,
        microKind: 'cloth_fold', normalScale: 0.50
    });
    const matBrass = makeMat('mat_frog_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPetal = makeMat('mat_frog_petal', 'secondary_trim', {
        color: pal.petal, roughness: 0.28, metalness: 0.02,
        clearcoat: 0.72, clearcoatRoughness: 0.15
    });
    const matSmile = makeMat('mat_frog_smile', 'secondary_trim', {
        color: '#2B221E', roughness: 0.26, metalness: 0.08
    });
    const matDew = makeMat('mat_frog_dew', 'glass_clear', {
        color: '#E6F9FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.72, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_frog_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_frog_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.plaqueBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 2;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 42px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CERAMIC FROG', w * 0.5, h * 0.42, w - 80);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = '600 22px sans-serif';
        ctx2d.fillText('ARTISAN GLAZE EDITION', w * 0.5, h * 0.74, w - 96);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.celadon_jade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_frog_glaze) matByName.mat_frog_glaze.color.set(p.glaze);
        if (matByName.mat_frog_belly) matByName.mat_frog_belly.color.set(p.belly);
        if (matByName.mat_frog_spot) matByName.mat_frog_spot.color.set(p.spot);
        if (matByName.mat_frog_blush) matByName.mat_frog_blush.color.set(p.blush);
        if (matByName.mat_frog_pad) matByName.mat_frog_pad.color.set(p.pad);
        if (matByName.mat_frog_wood) matByName.mat_frog_wood.color.set(p.wood);
        if (matByName.mat_frog_velvet) matByName.mat_frog_velvet.color.set(p.velvet);
        if (matByName.mat_frog_brass) matByName.mat_frog_brass.color.set(p.brass);
        if (matByName.mat_frog_petal) matByName.mat_frog_petal.color.set(p.petal);
        if (matByName.mat_frog_glow) {
            matByName.mat_frog_glow.color.set(g);
            setDayEmissive(matByName.mat_frog_glow, g, 0.30);
            setNightEmissive(matByName.mat_frog_glow, g, 1.45);
        }
        if (matByName.mat_frog_plaque_decal) {
            setDayEmissive(matByName.mat_frog_plaque_decal, g, 0.12);
            setNightEmissive(matByName.mat_frog_plaque_decal, g, 0.85);
        }
    });

    const segMed = lodSeg(24, 14);
    const segSm = lodSeg(14, 8);

    // 1. Optional Carved Wooden Display Plinth + Brass Feet + Velvet Pad + Collector Plaque
    if (hasPedestal) {
        const plinthGeo = makeLatheProfile([
            [0, 0],
            [L.rPlinth * 0.96, 0],
            [L.rPlinth, 0.025 * S],
            [L.rPlinth * 0.94, 0.055 * S],
            [L.rPlinth * 0.90, 0.095 * S],
            [L.rPlinth * 0.95, 0.122 * S],
            [L.rPlinth * 0.92, L.plinthH],
            [0, L.plinthH]
        ], segMed, [1.06, 1.0, 0.98]);
        const plinth = markNamedPart(makeMesh('ornament_wood_plinth', plinthGeo, matWood));
        animGroup.add(plinth);

        const velvetGeo = makeLatheProfile([
            [0, 0],
            [L.rPlinth * 0.85, 0],
            [L.rPlinth * 0.86, L.velvetH * 0.72],
            [L.rPlinth * 0.82, L.velvetH],
            [0, L.velvetH]
        ], segMed, [1.05, 1.0, 0.97]);
        const velvetPad = makeMesh('ornament_velvet_pad', velvetGeo, matVelvet);
        velvetPad.position.set(0, L.plinthH - 0.002 * S, 0);
        animGroup.add(velvetPad);

        const footGeo = makeLatheProfile([
            [0, 0],
            [0.036 * S, 0],
            [0.044 * S, 0.014 * S],
            [0.032 * S, 0.028 * S],
            [0, 0.028 * S]
        ], segSm);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const foot = makeMesh(`ornament_plinth_foot_${i + 1}`, footGeo, matBrass);
            foot.position.set(
                Math.cos(ang) * L.rPlinth * 0.84 * 1.05,
                -0.012 * S,
                Math.sin(ang) * L.rPlinth * 0.84 * 0.97
            );
            animGroup.add(foot);
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'ornament_plaque_bezel',
            makeRoundedBox(0.30 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, roleProfile.smoothness),
            matBrass
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.014 * S, [0, -0.004 * S, 0], animGroup);
        mountSurfaceDecal('ornament_plaque_face', plaqueHousing, matPlaque, [0.258 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 2. Sculpted Ceramic Lily-Pad Dish + Radial Veins + Dewdrops
    const padPts = [];
    const padCount = 26;
    const notchAng = -Math.PI * 0.24;
    for (let i = 0; i < padCount; i++) {
        const u = i / padCount;
        const a = notchAng + 0.16 + u * (Math.PI * 2 - 0.32);
        const wave = 1.0 + 0.032 * Math.sin(a * 7);
        padPts.push([Math.cos(a) * L.rPad * wave, Math.sin(a) * L.rPad * 0.96 * wave]);
    }
    padPts.push([Math.cos(notchAng) * L.rPad * 0.30, Math.sin(notchAng) * L.rPad * 0.30]);
    const lilyPadGeo = makeBeveledExtrude(padPts, L.padH * 0.72, 0.014 * S, {
        axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2, smoothBevel: true
    });
    const lilyPad = markNamedPart(makeMesh('ornament_lily_pad', lilyPadGeo, matPad));
    lilyPad.position.set(0, L.padY + L.padH * 0.48, 0);
    animGroup.add(lilyPad);

    const veinAngles = [-2.5, -1.7, 0.35, 1.35, 2.25];
    for (const [idx, ang] of veinAngles.entries()) {
        const veinPts = [
            [Math.cos(ang) * 0.06 * S, L.padY + L.padH - 0.006 * S, Math.sin(ang) * 0.06 * S],
            [Math.cos(ang) * L.rPad * 0.52, L.padY + L.padH + 0.001 * S, Math.sin(ang) * L.rPad * 0.50],
            [Math.cos(ang) * L.rPad * 0.86, L.padY + L.padH - 0.004 * S, Math.sin(ang) * L.rPad * 0.83]
        ];
        const vein = makeMesh(
            `ornament_pad_vein_${idx + 1}`,
            makeTaperedTube(veinPts, [0.009 * S, 0.007 * S, 0.003 * S], 8, 6, { capEnds: true }),
            matGlaze
        );
        animGroup.add(vein);
    }

    const dewSpecs = [
        { x: -0.25 * S, z: 0.15 * S, r: 0.022 * S },
        { x: -0.20 * S, z: 0.22 * S, r: 0.015 * S },
        { x: 0.14 * S, z: -0.24 * S, r: 0.018 * S }
    ];
    for (const [idx, d] of dewSpecs.entries()) {
        const dewGeo = new THREE.SphereGeometry(d.r, 12, 10);
        dewGeo.scale(1.15, 0.68, 1.15);
        const dew = makeMesh(`ornament_dewdrop_${idx + 1}`, dewGeo, matDew, false);
        dew.position.set(d.x, L.padY + L.padH + d.r * 0.34, d.z);
        animGroup.add(dew);
    }

    // 3. Hero Sculpted Glazed Ceramic Frog
    const frogGroup = makeGroup('ceramic_frog_group');
    animGroup.add(frogGroup);

    const bodyProfile = [
        [0, 0],
        [L.rBody * 0.72, 0.004 * S],
        [L.rBody * 0.98, L.bodyH * 0.16],
        [L.rBody * 1.06, L.bodyH * 0.38],
        [L.rBody * 0.97, L.bodyH * 0.62],
        [L.rBody * 0.82, L.bodyH * 0.82],
        [L.rBody * 0.56, L.bodyH * 0.96],
        [0, L.bodyH]
    ];
    const bodyGeo = makeLatheProfile(bodyProfile, segMed, [1.08, 1.0, 0.96]);
    const frogBody = markNamedPart(makeMesh('frog_ceramic_body', bodyGeo, matGlaze));
    frogBody.position.set(0, L.frogSeatY, -0.02 * S);
    frogBody.rotation.x = 0.14;
    frogGroup.add(frogBody);

    const bellyGeo = makeLatheProfile([
        [0, 0],
        [L.rBody * 0.62, 0.012 * S],
        [L.rBody * 0.80, L.bodyH * 0.26],
        [L.rBody * 0.76, L.bodyH * 0.52],
        [L.rBody * 0.56, L.bodyH * 0.74],
        [0, L.bodyH * 0.82]
    ], segMed, [0.96, 1.0, 0.42]);
    const frogBelly = markNamedPart(makeMesh('frog_glazed_belly', bellyGeo, matBelly));
    frogBelly.position.set(0, L.frogSeatY + 0.026 * S, L.rBody * 0.54);
    frogBelly.rotation.x = 0.08;
    frogGroup.add(frogBelly);

    // Broad Vinyl-Chibi Frog Head + Snout + Smile
    const headGeo = makeRoundedBox(L.headW, L.headH, L.headD, L.headH * 0.44, 4, 2.25);
    const frogHead = markNamedPart(makeMesh('frog_ceramic_head', headGeo, matGlaze));
    frogHead.position.set(0, L.headY, L.headZ);
    frogHead.rotation.x = 0.06;
    frogGroup.add(frogHead);

    const snoutGeo = makeRoundedBox(L.headW * 0.82, L.headH * 0.44, L.headD * 0.48, L.headH * 0.20, 3, 2.2);
    const frogSnout = makeMesh('frog_ceramic_snout', snoutGeo, matGlaze);
    frogSnout.position.set(0, L.headY - L.headH * 0.12, L.headZ + L.headD * 0.34);
    frogGroup.add(frogSnout);

    const chinGeo = makeRoundedBox(L.headW * 0.66, L.headH * 0.24, L.headD * 0.36, L.headH * 0.10, 3, 2.2);
    const frogChin = makeMesh('frog_ceramic_chin', chinGeo, matBelly);
    frogChin.position.set(0, L.headY - L.headH * 0.32, L.headZ + L.headD * 0.28);
    frogGroup.add(frogChin);

    const smilePts = [];
    for (let i = 0; i <= 10; i++) {
        const u = (i / 10) * 2 - 1;
        const sx = u * L.headW * 0.34;
        const sy = L.headY - L.headH * 0.18 + u * u * 0.022 * S;
        const sz = L.headZ + L.headD * 0.54 - u * u * 0.048 * S;
        smilePts.push([sx, sy, sz]);
    }
    const frogSmile = makeMesh(
        'frog_glazed_smile',
        makeTaperedTube(smilePts, [0.005 * S, 0.008 * S, 0.005 * S], 12, 8, { capEnds: true }),
        matSmile
    );
    frogGroup.add(frogSmile);

    // Twin Elevated Eye Turrets + Glossy Collectible Eyes + Cheek Blushes + Nostrils
    const rTurret = L.rEye * 1.48;
    const turretGeo = new THREE.SphereGeometry(rTurret, segMed, segSm);
    turretGeo.scale(1.0, 1.08, 1.0);
    const blushGeo = new THREE.SphereGeometry(0.036 * S, 12, 10);
    blushGeo.scale(1.25, 0.72, 0.45);
    const nostrilGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeX = sgn * L.headW * 0.31;
        const eyeY = L.headY + L.headH * 0.46;
        const eyeZ = L.headZ + L.headD * 0.16;

        const turret = markNamedPart(makeMesh(`frog_eye_turret_${side}`, turretGeo, matGlaze));
        turret.position.set(eyeX, eyeY, eyeZ);
        frogGroup.add(turret);

        const eye = buildStylizedEye(`frog_eye_${side}`, {
            radius: L.rEye,
            irisColor: pal.iris,
            scleraColor: '#FFFDF8',
            pupilShape: 'round',
            highlightStyle: 'anime_dual',
            showLash: false,
            showEyelid: true,
            eyelidColor: pal.glaze,
            skinMat: matGlaze
        });
        eye.group.position.set(eyeX + sgn * 0.006 * S, eyeY + 0.004 * S, eyeZ + rTurret * 0.62);
        eye.group.rotation.y = sgn * 0.22;
        frogGroup.add(eye.group);

        const cheek = makeMesh(`frog_cheek_blush_${side}`, blushGeo, matBlush);
        cheek.position.set(sgn * L.headW * 0.36, L.headY - L.headH * 0.12, L.headZ + L.headD * 0.38);
        cheek.rotation.y = sgn * 0.46;
        frogGroup.add(cheek);

        const nostril = makeMesh(`frog_nostril_${side}`, nostrilGeo, matSmile);
        nostril.position.set(sgn * 0.032 * S, L.headY - L.headH * 0.03, L.headZ + L.headD * 0.56);
        frogGroup.add(nostril);
    }
    turretGeo.dispose();
    blushGeo.dispose();
    nostrilGeo.dispose();

    // Sculpted Folded Hind Haunches + Webbed Back Feet + Front Forelegs & Paws
    const haunchGeo = makeLatheProfile([
        [0, 0],
        [0.056 * S, 0.015 * S],
        [0.095 * S, 0.085 * S],
        [0.088 * S, 0.165 * S],
        [0.052 * S, 0.225 * S],
        [0, 0.245 * S]
    ], segSm, [0.76, 1.0, 1.15]);

    const webbedFootPts = [
        [-0.035 * S, -0.055 * S],
        [0.035 * S, -0.055 * S],
        [0.068 * S, 0.045 * S],
        [0.038 * S, 0.062 * S],
        [0.016 * S, 0.032 * S],
        [0.0, 0.072 * S],
        [-0.016 * S, 0.032 * S],
        [-0.038 * S, 0.062 * S],
        [-0.068 * S, 0.045 * S]
    ];
    const hindFootGeo = makeBeveledExtrude(webbedFootPts, 0.022 * S, 0.008 * S, {
        axis: 'y', cornerRadius: 0.009 * S, bevelSegments: 2, smoothBevel: true
    });

    const frontPawPts = [
        [-0.028 * S, -0.038 * S],
        [0.028 * S, -0.038 * S],
        [0.052 * S, 0.030 * S],
        [0.026 * S, 0.044 * S],
        [0.0, 0.052 * S],
        [-0.026 * S, 0.044 * S],
        [-0.052 * S, 0.030 * S]
    ];
    const frontPawGeo = makeBeveledExtrude(frontPawPts, 0.020 * S, 0.007 * S, {
        axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 2, smoothBevel: true
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;

        const haunch = markNamedPart(makeMesh(`frog_hind_haunch_${side}`, haunchGeo, matGlaze));
        haunch.position.set(sgn * (L.rBody * 0.90), L.frogSeatY + 0.020 * S, -0.055 * S);
        haunch.rotation.set(0.58, sgn * 0.28, -sgn * 0.34);
        frogGroup.add(haunch);

        const hindFoot = makeMesh(`frog_hind_foot_${side}`, hindFootGeo, matGlaze);
        hindFoot.position.set(sgn * (L.rBody * 1.06), L.padY + L.padH + 0.006 * S, 0.018 * S);
        hindFoot.rotation.y = sgn * 0.58;
        frogGroup.add(hindFoot);

        const armPts = [
            [sgn * (L.rBody * 0.72), L.frogSeatY + L.bodyH * 0.62, 0.055 * S],
            [sgn * (L.rBody * 0.86), L.frogSeatY + L.bodyH * 0.34, 0.145 * S],
            [sgn * (L.rBody * 0.54), L.padY + L.padH + 0.016 * S, 0.185 * S]
        ];
        const foreleg = markNamedPart(makeMesh(
            `frog_foreleg_${side}`,
            makeTaperedTube(armPts, [0.052 * S, 0.044 * S, 0.038 * S], 12, 10, { capEnds: true }),
            matGlaze
        ));
        frogGroup.add(foreleg);

        const frontPaw = makeMesh(`frog_front_paw_${side}`, frontPawGeo, matGlaze);
        frontPaw.position.set(sgn * (L.rBody * 0.50), L.padY + L.padH + 0.006 * S, 0.205 * S);
        frontPaw.rotation.y = -sgn * 0.24;
        frogGroup.add(frontPaw);
    }
    haunchGeo.dispose();
    hindFootGeo.dispose();
    frontPawGeo.dispose();

    // 4. Back-3/4 & Top-Down Ceramic Glaze Spots + Kiln Maker's Seal
    const spotSpecs = [
        { pos: [0, L.frogSeatY + L.bodyH * 0.72, -L.rBody * 0.80], r: 0.044 * S, rot: [-0.45, 0, 0] },
        { pos: [0.088 * S * chubbiness, L.frogSeatY + L.bodyH * 0.52, -L.rBody * 0.82], r: 0.036 * S, rot: [-0.25, 0.42, 0] },
        { pos: [-0.095 * S * chubbiness, L.frogSeatY + L.bodyH * 0.48, -L.rBody * 0.80], r: 0.032 * S, rot: [-0.20, -0.45, 0] },
        { pos: [0.024 * S, L.frogSeatY + L.bodyH * 0.30, -L.rBody * 0.96], r: 0.040 * S, rot: [0.10, 0.12, 0] },
        { pos: [-0.072 * S * chubbiness, L.headY + L.headH * 0.34, L.headZ - L.headD * 0.22], r: 0.028 * S, rot: [-0.82, -0.25, 0] }
    ];
    for (const [idx, sp] of spotSpecs.entries()) {
        const spGeo = new THREE.SphereGeometry(sp.r, 12, 10);
        spGeo.scale(1.18, 1.0, 0.36);
        const spMesh = makeMesh(`frog_back_glaze_spot_${idx + 1}`, spGeo, matSpot);
        spMesh.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
        spMesh.rotation.set(sp.rot[0], sp.rot[1], sp.rot[2]);
        frogGroup.add(spMesh);
    }

    const sealGeo = makeLatheProfile([
        [0, 0],
        [0.034 * S, 0],
        [0.036 * S, 0.010 * S],
        [0.028 * S, 0.014 * S],
        [0, 0.014 * S]
    ], segSm);
    const kilnSeal = makeMesh('frog_kiln_maker_seal', sealGeo, matBrass);
    kilnSeal.rotation.x = -Math.PI * 0.5 + 0.22;
    kilnSeal.position.set(0, L.frogSeatY + 0.048 * S, -L.rBody * 0.96);
    frogGroup.add(kilnSeal);

    // 5. Optional Asymmetric Hero Accents: Gilded Frog Crown + Ceramic Lotus Blossom
    if (hasCrownAndLotus) {
        const crownPivot = markNamedPart(mountPivotAtLocal('crown_pivot', frogGroup, [0, L.headY + L.headH * 0.45, L.headZ + 0.01 * S], {
            role: 'decorative_crown', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] }
        }));
        const crownOffset = makeOffsetGroup(crownPivot, 'crown_offset', { rot: [0.06, 0.12, -0.17], pos: [0.008 * S, 0, 0] });

        const crownBandGeo = makeLatheProfile([
            [0, 0],
            [L.rCrown * 0.84, 0],
            [L.rCrown * 0.90, L.crownH * 0.32],
            [L.rCrown * 1.05, L.crownH * 0.68],
            [L.rCrown * 0.78, L.crownH * 0.68],
            [0, L.crownH * 0.52]
        ], segSm);
        const crownBand = markNamedPart(makeMesh('frog_brass_crown_band', crownBandGeo, matBrass));
        crownOffset.add(crownBand);

        const prongGeo = makeLatheProfile([
            [0, 0],
            [0.016 * S, 0],
            [0.012 * S, 0.036 * S],
            [0.018 * S, 0.048 * S],
            [0, 0.056 * S]
        ], 8);
        for (let i = 0; i < 5; i++) {
            const a = (i / 5) * Math.PI * 2;
            const prong = makeMesh(`frog_crown_prong_${i + 1}`, prongGeo, matBrass);
            prong.position.set(Math.cos(a) * L.rCrown * 0.94, L.crownH * 0.56, Math.sin(a) * L.rCrown * 0.94);
            prong.rotation.z = -Math.cos(a) * 0.22;
            prong.rotation.x = Math.sin(a) * 0.22;
            crownOffset.add(prong);
        }
        prongGeo.dispose();

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', crownOffset, [0, L.crownH * 0.92, 0], {
            role: 'energy_core', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.9 }
        }));
        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
        const crownGem = markNamedPart(makeMesh('frog_crown_core_gem', gemGeo, matGlow, false));
        corePivot.add(crownGem);

        // Asymmetric Ceramic Lotus Blossom resting on +X/+Z rim of lily pad
        const lotusGroup = makeGroup('ornament_ceramic_lotus');
        lotusGroup.position.set(0.24 * S, L.padY + L.padH + 0.002 * S, 0.14 * S);
        animGroup.add(lotusGroup);

        const outerPetalGeo = makeCurvedPatch(0.056 * S, 0.072 * S, 0.012 * S, 0.45, 0.55, { segX: 4, segY: 5, oval: 0.85 });
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            const p = makeMesh(`ornament_lotus_outer_${i + 1}`, outerPetalGeo, matPetal);
            p.position.set(Math.cos(a) * 0.044 * S, 0.024 * S, Math.sin(a) * 0.044 * S);
            p.rotation.order = 'YXZ';
            p.rotation.y = -a + Math.PI * 0.5;
            p.rotation.x = 0.88;
            lotusGroup.add(p);
        }
        outerPetalGeo.dispose();

        const innerPetalGeo = makeCurvedPatch(0.040 * S, 0.058 * S, 0.010 * S, 0.55, 0.65, { segX: 4, segY: 5, oval: 0.85 });
        for (let i = 0; i < 5; i++) {
            const a = (i / 5) * Math.PI * 2 + 0.32;
            const p = makeMesh(`ornament_lotus_inner_${i + 1}`, innerPetalGeo, matPetal);
            p.position.set(Math.cos(a) * 0.024 * S, 0.036 * S, Math.sin(a) * 0.024 * S);
            p.rotation.order = 'YXZ';
            p.rotation.y = -a + Math.PI * 0.5;
            p.rotation.x = 0.48;
            lotusGroup.add(p);
        }
        innerPetalGeo.dispose();

        const lotusCoreGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
        const lotusCore = markNamedPart(makeMesh('ornament_lotus_glow_bud', lotusCoreGeo, matGlow, false));
        lotusCore.position.set(0, 0.034 * S, 0);
        lotusGroup.add(lotusCore);
    }

    addSocket('label_anchor', animGroup, [0, L.headTopY + (hasCrownAndLotus ? 0.22 : 0.13) * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addAutoCollider(animGroup, { name: 'col_ceramic_frog_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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