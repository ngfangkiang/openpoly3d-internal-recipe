// Asset: golden_rooster_figurine | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted gilded rooster collectible figurine on stepped rosewood & velvet plinth with brass nameplate,
// layered plumage, crimson lacquer comb/wattles, glowing sun-pearl core, and optional orbiting halo ring.

export const meta = {
    id: 'golden_rooster_figurine',
    name: 'Golden Rooster Figurine',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'collectible_figurine', 'orbital_icon'],
    sceneTags: ['rooster', 'golden', 'figurine', 'collectible', 'gilded', 'royal', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_gold', options: ['imperial_gold', 'celadon_jade', 'rose_vermilion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tailPlumeCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasDisplayPlinth: { type: 'boolean', group: 'structure', default: true },
        hasHaloRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Imperial 24K Gold Hero',
            values: { colorway: 'imperial_gold', accentColor: '', tailPlumeCount: 5, hasDisplayPlinth: true, hasHaloRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Celadon Desk Idol',
            values: { colorway: 'celadon_jade', accentColor: '', tailPlumeCount: 3, hasDisplayPlinth: false, hasHaloRing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Sovereign Collector',
            values: { colorway: 'imperial_gold', accentColor: '', tailPlumeCount: 7, hasDisplayPlinth: true, hasHaloRing: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Jade Lantern Glow',
            values: { colorway: 'celadon_jade', accentColor: '#2EE6A6', tailPlumeCount: 4, hasDisplayPlinth: true, hasHaloRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Rose Gold Gallery Edition',
            values: { colorway: 'rose_vermilion', accentColor: '#FF7A59', tailPlumeCount: 6, hasDisplayPlinth: true, hasHaloRing: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['golden_dragon_figurine', 'imperial_jade_seal', 'lacquer_display_pedestal', 'auspicious_coin_bowl'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeSmoothBlob, makeFeatherGeo, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_gold', 'celadon_jade', 'rose_vermilion'], 'imperial_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tailPlumeCount = clampInt(options.tailPlumeCount, 3, 7, 5);
    const hasDisplayPlinth = options.hasDisplayPlinth !== undefined ? Boolean(options.hasDisplayPlinth) : true;
    const hasHaloRing = options.hasHaloRing !== undefined ? Boolean(options.hasHaloRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, tailPlumeCount, hasDisplayPlinth, hasHaloRing, nightMode, scale: S });

    const PALETTES = {
        imperial_gold: {
            gold: '#E5B549',
            roseGold: '#C47A38',
            comb: '#C92A35',
            beak: '#F0D388',
            wood: '#3B2219',
            velvet: '#731922',
            glow: '#FF9E2C'
        },
        celadon_jade: {
            gold: '#DFC47C',
            roseGold: '#9B7E4E',
            comb: '#2E8B67',
            beak: '#EDE0B4',
            wood: '#22262E',
            velvet: '#1D4E4F',
            glow: '#2EE6A6'
        },
        rose_vermilion: {
            gold: '#E09F87',
            roseGold: '#D4A24C',
            comb: '#A81E32',
            beak: '#F3D7B6',
            wood: '#4A2E20',
            velvet: '#222F4D',
            glow: '#FF7A59'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthFootH = hasDisplayPlinth ? 0.024 * S : 0;
    const plinthBaseH = hasDisplayPlinth ? 0.105 * S : 0;
    const plinthStepH = hasDisplayPlinth ? 0.044 * S : 0;
    const velvetH = hasDisplayPlinth ? 0.022 * S : 0;
    const plinthTopY = hasDisplayPlinth ? (plinthFootH + plinthBaseH + plinthStepH + velvetH - 0.014 * S) : 0;
    const moundH = 0.088 * S;
    const moundTopY = plinthTopY + moundH;

    const L = strictLayout({
        S,
        tailPlumeCount,
        hasDisplayPlinth,
        hasHaloRing,
        plinthW: 0.66 * S,
        plinthD: 0.56 * S,
        plinthFootH,
        plinthBaseH,
        plinthStepH,
        velvetH,
        plinthTopY,
        moundR: 0.21 * S,
        moundH,
        moundTopY,
        legHipY: moundTopY + 0.175 * S,
        legSpanX: 0.072 * S,
        bodyCenterY: moundTopY + 0.305 * S,
        bodyZ: 0.02 * S,
        neckBaseY: moundTopY + 0.38 * S,
        neckBaseZ: 0.145 * S,
        headY: moundTopY + 0.595 * S,
        headZ: 0.185 * S,
        rHead: 0.092 * S,
        rOrbit: 0.50 * S,
        orbitY: moundTopY + 0.38 * S
    });

    const matGold = makeMat('mat_rooster_gold', 'primary_surface', {
        color: pal.gold, roughness: 0.24, metalness: 0.56,
        hdrMetalness: 0.92, hdrClearcoat: 0.35, aoMode: 'warm'
    });
    const matRoseGold = makeMat('mat_rooster_rose_gold', 'secondary_trim', {
        color: pal.roseGold, roughness: 0.32, metalness: 0.54,
        hdrMetalness: 0.88, aoMode: 'warm'
    });
    const matBeak = makeMat('mat_rooster_beak', 'metal_hardware', {
        color: pal.beak, roughness: 0.26, metalness: 0.50,
        hdrMetalness: 0.84, aoMode: 'warm'
    });
    const matComb = makeMat('mat_rooster_comb', 'organic_skin', {
        color: pal.comb, roughness: 0.20, metalness: 0.08,
        hdrClearcoat: 0.78, hdrClearcoatRoughness: 0.14, aoMode: 'warm'
    });
    const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.04,
        microKind: 'wood', aoMode: 'warm'
    });
    const matVelvet = makeMat('mat_plinth_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02,
        microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matEye = makeMat('mat_rooster_eye', 'glass_clear', {
        color: '#141820', roughness: 0.08, metalness: 0.15,
        hdrClearcoat: 0.92, hdrClearcoatRoughness: 0.06
    });
    const matCore = makeMat('mat_auspicious_pearl', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rooster_gold) matByName.mat_rooster_gold.color.set(p.gold);
        if (matByName.mat_rooster_rose_gold) matByName.mat_rooster_rose_gold.color.set(p.roseGold);
        if (matByName.mat_rooster_comb) matByName.mat_rooster_comb.color.set(p.comb);
        if (matByName.mat_rooster_beak) matByName.mat_rooster_beak.color.set(p.beak);
        if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
        if (matByName.mat_plinth_velvet) matByName.mat_plinth_velvet.color.set(p.velvet);
        if (matByName.mat_auspicious_pearl) {
            matByName.mat_auspicious_pearl.color.set(g);
            setDayEmissive(matByName.mat_auspicious_pearl, g, 0.30);
            setNightEmissive(matByName.mat_auspicious_pearl, g, 1.45);
        }
    });

    // 1. Optional Stepped Rosewood & Velvet Display Plinth
    if (L.hasDisplayPlinth) {
        const footGeo = makeRoundedBox(0.10 * S, L.plinthFootH + 0.012 * S, 0.10 * S, 0.012 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRoseGold);
                foot.position.set(sx * (L.plinthW * 0.40), (L.plinthFootH + 0.012 * S) * 0.5, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plinthBase = markNamedPart(makeMesh(
            'display_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthBaseH, L.plinthD, 0.026 * S, 3, roleProfile.smoothness),
            matWood
        ));
        plinthBase.position.set(0, L.plinthFootH + L.plinthBaseH * 0.5 - 0.004 * S, 0);
        animGroup.add(plinthBase);

        const plinthStep = makeMesh(
            'display_plinth_step',
            makeRoundedBox(L.plinthW - 0.064 * S, L.plinthStepH, L.plinthD - 0.064 * S, 0.018 * S, 2, roleProfile.smoothness),
            matWood
        );
        plinthStep.position.set(0, L.plinthFootH + L.plinthBaseH + L.plinthStepH * 0.5 - 0.010 * S, 0);
        animGroup.add(plinthStep);

        const velvetPad = markNamedPart(makeMesh(
            'display_velvet_pad',
            makeRoundedBox(L.plinthW - 0.13 * S, L.velvetH, L.plinthD - 0.13 * S, 0.010 * S, 2, 2.3),
            matVelvet
        ));
        velvetPad.position.set(0, L.plinthTopY - L.velvetH * 0.5 + 0.004 * S, 0);
        animGroup.add(velvetPad);

        const plaqueBezel = markNamedPart(makeMesh(
            'plinth_plaque_bezel',
            makeRoundedBox(0.32 * S, 0.082 * S, 0.036 * S, 0.010 * S, 2, 2.5),
            matGold
        ));
        mountOnBounds(plaqueBezel, plinthBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_rooster_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#1E1410';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#E5B549';
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.strokeStyle = '#9E7428';
            ctx2d.lineWidth = 3;
            ctx2d.strokeRect(24, 24, w - 48, h - 48);
            ctx2d.fillStyle = '#F5D67B';
            ctx2d.font = 'bold 42px Georgia, serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('GOLDEN ROOSTER', w * 0.5, h * 0.44, w - 84);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 22px sans-serif';
            ctx2d.fillText('IMPERIAL EDITION', w * 0.5, h * 0.74, w - 96);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
            nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
        });
        mountSurfaceDecal('plinth_plaque_face', plaqueBezel, matPlaque, [0.275 * S, 0.062 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rearMedallion = makeMesh(
            'plinth_rear_medallion',
            makeLatheProfile([[0, 0], [0.038 * S, 0], [0.038 * S, 0.012 * S], [0.032 * S, 0.018 * S], [0, 0.018 * S]], 18),
            matRoseGold
        );
        rearMedallion.rotation.x = -Math.PI * 0.5;
        mountOnBounds(rearMedallion, plinthBase, '-z', 0.008 * S, [0, 0, 0], animGroup);

        const matSeal = makeCanvasDecal('mat_rear_seal_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#2A1812';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#E5B549';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.fillStyle = '#F5D67B';
            ctx2d.font = 'bold 72px Georgia, serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('24K', w * 0.5, h * 0.52, w * 0.62);
        }, { width: 256, height: 256, clipCircle: true });
        mountSurfaceDecal('plinth_rear_seal', rearMedallion, matSeal, [0.058 * S, 0.058 * S], {
            face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 2. Sculpted Gilded Treasure Mound & Coin Accents
    const moundGeo = makeLatheProfile([
        [0, 0],
        [L.moundR, 0],
        [L.moundR * 0.96, L.moundH * 0.30],
        [L.moundR * 0.84, L.moundH * 0.76],
        [L.moundR * 0.66, L.moundH],
        [0, L.moundH]
    ], 24);
    const moundMesh = markNamedPart(makeMesh('rooster_treasure_mound', moundGeo, matRoseGold));
    moundMesh.position.set(0, L.plinthTopY - (L.hasDisplayPlinth ? 0.010 * S : 0), 0);
    animGroup.add(moundMesh);

    const coinGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.046 * S, 0.007 * S],
        [0.044 * S, 0.014 * S], [0, 0.014 * S]
    ], 16);
    const coinPlacements = [
        { x: -0.145 * S, z: 0.095 * S, ry: 0.4, rx: 0.14 },
        { x: 0.150 * S, z: -0.075 * S, ry: -0.6, rx: -0.12 },
        { x: -0.125 * S, z: -0.115 * S, ry: 0.9, rx: 0.10 }
    ];
    for (const [ci, cp] of coinPlacements.entries()) {
        const coin = makeMesh(`mound_coin_${ci + 1}`, coinGeo, matGold);
        coin.position.set(cp.x, L.plinthTopY + 0.022 * S, cp.z);
        coin.rotation.set(cp.rx, cp.ry, 0.12 * (ci - 1));
        animGroup.add(coin);
    }
    coinGeo.dispose();

    // Asymmetric Front-Right Lotus Cradle & Glowing Auspicious Sun-Pearl (core_pivot)
    const lotusX = 0.145 * S;
    const lotusZ = 0.125 * S;
    const lotusBaseY = L.plinthTopY + 0.036 * S;
    const lotusCup = makeMesh(
        'lotus_cradle_cup',
        makeLatheProfile([
            [0, 0], [0.038 * S, 0], [0.056 * S, 0.022 * S],
            [0.062 * S, 0.048 * S], [0.044 * S, 0.038 * S], [0, 0.024 * S]
        ], 14),
        matGold
    );
    lotusCup.position.set(lotusX, lotusBaseY - 0.014 * S, lotusZ);
    animGroup.add(lotusCup);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [lotusX, lotusBaseY + 0.072 * S, lotusZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
    }));
    const pearlMesh = makeMesh(
        'auspicious_sun_pearl',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.046 * S, 1))),
        matCore,
        false
    );
    pearlMesh.userData.allowFloat = true;
    corePivot.add(pearlMesh);

    // 3. Rooster Legs, Spurs & Sculpted Claws (Firmly Planted into Mound)
    const drumGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.038 * S, 0.048 * S],
        [0.052 * S, 0.095 * S], [0.044 * S, 0.125 * S], [0, 0.130 * S]
    ], 14);
    const spurGeo = makeLatheProfile([
        [0, 0], [0.012 * S, 0], [0.008 * S, 0.024 * S], [0.002 * S, 0.042 * S], [0, 0.044 * S]
    ], 10);

    for (const side of ['l', 'r']) {
        const sx = side === 'l' ? 1 : -1;
        const xLeg = sx * L.legSpanX;
        const footZ = side === 'l' ? 0.038 * S : 0.008 * S;

        const drum = makeMesh(`rooster_drumstick_${side}`, drumGeo, matGold);
        drum.position.set(xLeg, L.legHipY - 0.075 * S, footZ - 0.018 * S);
        drum.rotation.set(0.18, 0, sx * -0.08);
        animGroup.add(drum);

        const shank = makeMesh(
            `rooster_shank_${side}`,
            makeTaperedTube([
                [xLeg, L.legHipY - 0.048 * S, footZ - 0.016 * S],
                [xLeg, L.moundTopY + 0.055 * S, footZ - 0.008 * S],
                [xLeg, L.moundTopY - 0.014 * S, footZ]
            ], [0.022 * S, 0.016 * S, 0.018 * S], 10, 10),
            matBeak
        );
        animGroup.add(shank);

        const spur = makeMesh(`rooster_spur_${side}`, spurGeo, matBeak);
        spur.position.set(xLeg - sx * 0.006 * S, L.moundTopY + 0.042 * S, footZ - 0.014 * S);
        spur.rotation.set(-1.18, sx * -0.25, 0);
        animGroup.add(spur);

        const toeAngles = [-0.46, 0.0, 0.46];
        for (const [ti, ang] of toeAngles.entries()) {
            const toeLen = ti === 1 ? 0.082 * S : 0.066 * S;
            const tx = xLeg + Math.sin(ang) * toeLen;
            const tz = footZ + Math.cos(ang) * toeLen;
            const toe = makeMesh(
                `rooster_toe_${side}_${ti + 1}`,
                makeTaperedTube([
                    [xLeg, L.moundTopY + 0.004 * S, footZ],
                    [xLeg + Math.sin(ang) * toeLen * 0.55, L.moundTopY - 0.002 * S, footZ + Math.cos(ang) * toeLen * 0.55],
                    [tx, L.moundTopY - 0.016 * S, tz]
                ], [0.014 * S, 0.011 * S, 0.005 * S], 8, 8),
                matBeak
            );
            animGroup.add(toe);
        }
        const rearToe = makeMesh(
            `rooster_toe_rear_${side}`,
            makeTaperedTube([
                [xLeg, L.moundTopY + 0.006 * S, footZ - 0.004 * S],
                [xLeg - sx * 0.008 * S, L.moundTopY - 0.012 * S, footZ - 0.048 * S]
            ], [0.012 * S, 0.005 * S], 6, 8),
            matBeak
        );
        animGroup.add(rearToe);
    }
    drumGeo.dispose();
    spurGeo.dispose();

    // 4. Sculpted Proud-Breasted Rooster Body (Loft Surface)
    const bodyPath = [
        [0, L.bodyCenterY + 0.065 * S, -0.215 * S],
        [0, L.bodyCenterY + 0.025 * S, -0.115 * S],
        [0, L.bodyCenterY - 0.005 * S, 0.015 * S],
        [0, L.bodyCenterY + 0.025 * S, 0.130 * S],
        [0, L.neckBaseY + 0.030 * S, L.neckBaseZ + 0.045 * S]
    ];
    const bodyStations = [
        { t: 0.0, profile: 'circle', scaleX: 0.052 * S, scaleY: 0.056 * S },
        { t: 0.28, profile: 'circle', scaleX: 0.118 * S, scaleY: 0.118 * S },
        { t: 0.56, profile: 'circle', scaleX: 0.152 * S, scaleY: 0.148 * S },
        { t: 0.82, profile: 'circle', scaleX: 0.128 * S, scaleY: 0.132 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.068 * S, scaleY: 0.068 * S }
    ];
    const bodyGeo = makeLoftSurface(bodyPath, bodyStations, {
        tubularSeg: 24, radialSeg: 20, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const bodyMesh = markNamedPart(makeMesh('rooster_body_torso', bodyGeo, matGold));
    animGroup.add(bodyMesh);

    // Sculpted Breast Medallion Relief (Front Chest Accent)
    const breastCrest = makeMesh(
        'rooster_breast_crest',
        makeSmoothBlob(0.088 * S, { wSeg: 14, hSeg: 12, amp: 0.03, freq: 2.2, scaleX: 1.15, scaleY: 1.25, scaleZ: 0.65, seed: 11 }),
        matRoseGold
    );
    breastCrest.position.set(0, L.bodyCenterY + 0.008 * S, 0.142 * S);
    breastCrest.rotation.x = -0.22;
    animGroup.add(breastCrest);

    // Sculpted Tail-Base Cushion (Back 3/4 Transition)
    const tailCushion = makeMesh(
        'rooster_tail_cushion',
        makeSmoothBlob(0.082 * S, { wSeg: 14, hSeg: 12, amp: 0.04, freq: 2.5, scaleX: 1.05, scaleY: 0.95, scaleZ: 1.20, seed: 23 }),
        matGold
    );
    tailCushion.position.set(0, L.bodyCenterY + 0.072 * S, -0.195 * S);
    tailCushion.rotation.x = 0.35;
    animGroup.add(tailCushion);

    // 5. Arched Neck & Layered Hackle Feather Collar
    const neckMesh = markNamedPart(makeMesh(
        'rooster_neck',
        makeTaperedTube([
            [0, L.neckBaseY - 0.025 * S, L.neckBaseZ - 0.015 * S],
            [0, L.neckBaseY + 0.095 * S, L.neckBaseZ + 0.048 * S],
            [0, L.headY - 0.020 * S, L.headZ - 0.008 * S]
        ], [0.086 * S, 0.068 * S, 0.056 * S], 16, 16),
        matGold
    ));
    animGroup.add(neckMesh);

    const hackleCount = 7;
    for (let hi = 0; hi < hackleCount; hi++) {
        const ang = (hi / hackleCount) * Math.PI * 2;
        const hx = Math.sin(ang) * 0.078 * S;
        const hz = L.neckBaseZ + 0.022 * S + Math.cos(ang) * 0.078 * S;
        const hackle = makeMesh(
            `rooster_hackle_${hi + 1}`,
            makeFeatherGeo(0.115 * S, 0.056 * S, 0.016 * S, {
                segL: 5, ringPts: 6, droop: 0.028 * S, tipSharpness: 1.25, style: 'plume_phoenix'
            }),
            hi % 2 === 0 ? matRoseGold : matGold
        );
        hackle.position.set(hx, L.neckBaseY + 0.065 * S, hz);
        hackle.rotation.set(0.95 + (rand() - 0.5) * 0.08, ang, 0);
        animGroup.add(hackle);
    }

    // 6. Stylized Head, Crimson Scalloped Comb, Hooked Beak, Wattles & Eyes
    const headMesh = markNamedPart(makeMesh(
        'rooster_head',
        makeSmoothBlob(L.rHead, { wSeg: 18, hSeg: 14, amp: 0.025, freq: 2.0, scaleX: 0.92, scaleY: 0.96, scaleZ: 1.08, seed: 37 }),
        matGold
    ));
    headMesh.position.set(0, L.headY, L.headZ);
    animGroup.add(headMesh);

    // 5-Point Scalloped Cockscomb (makeBeveledExtrude along X: 2D (u, v) -> 3D (-w, v, u), u -> +Z)
    const combPoints = [
        [-0.085 * S, 0.025 * S],
        [-0.098 * S, 0.088 * S],
        [-0.065 * S, 0.132 * S],
        [-0.042 * S, 0.095 * S],
        [-0.022 * S, 0.148 * S],
        [0.006 * S, 0.104 * S],
        [0.026 * S, 0.152 * S],
        [0.052 * S, 0.100 * S],
        [0.076 * S, 0.132 * S],
        [0.096 * S, 0.074 * S],
        [0.072 * S, 0.020 * S]
    ];
    const combMesh = markNamedPart(makeMesh(
        'rooster_comb_crown',
        makeBeveledExtrude(combPoints, 0.026 * S, 0.008 * S, { axis: 'x', bevelSegments: 2, cornerRadius: 0.006 * S }),
        matComb
    ));
    combMesh.position.set(0, L.headY + L.rHead * 0.52, L.headZ + 0.004 * S);
    animGroup.add(combMesh);

    // Hooked Upper Beak & Lower Mandible
    const upperBeak = markNamedPart(makeMesh(
        'rooster_beak_upper',
        makeTaperedTube([
            [0, L.headY + 0.008 * S, L.headZ + L.rHead * 0.72],
            [0, L.headY + 0.004 * S, L.headZ + L.rHead * 1.25],
            [0, L.headY - 0.022 * S, L.headZ + L.rHead * 1.62]
        ], [0.032 * S, 0.020 * S, 0.004 * S], 10, 10),
        matBeak
    ));
    const lowerBeak = makeMesh(
        'rooster_beak_lower',
        makeTaperedTube([
            [0, L.headY - 0.016 * S, L.headZ + L.rHead * 0.72],
            [0, L.headY - 0.024 * S, L.headZ + L.rHead * 1.32]
        ], [0.024 * S, 0.005 * S], 8, 8),
        matBeak
    );
    animGroup.add(upperBeak, lowerBeak);

    // Twin Glossy Crimson Wattles
    const wattleGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0.006 * S], [0.022 * S, 0.022 * S],
        [0.018 * S, 0.044 * S], [0.009 * S, 0.056 * S], [0, 0.060 * S]
    ], 12);
    for (const side of ['l', 'r']) {
        const sx = side === 'l' ? 1 : -1;
        const wattle = makeMesh(`rooster_wattle_${side}`, wattleGeo, matComb);
        wattle.position.set(sx * 0.022 * S, L.headY - L.rHead * 1.02, L.headZ + L.rHead * 0.82);
        wattle.rotation.set(0.22, 0, sx * 0.24);
        animGroup.add(wattle);
    }
    wattleGeo.dispose();

    // Glossy Onyx Eyes & Gilded Eyelid Bezels
    const eyeGeo = new THREE.SphereGeometry(0.021 * S, 12, 10);
    const rimGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, 16);
    for (const side of ['l', 'r']) {
        const sx = side === 'l' ? 1 : -1;
        const ex = sx * (L.rHead * 0.78);
        const ey = L.headY + L.rHead * 0.22;
        const ez = L.headZ + L.rHead * 0.42;

        const eye = makeMesh(`rooster_eye_${side}`, eyeGeo, matEye);
        eye.position.set(ex, ey, ez);
        animGroup.add(eye);

        const rim = makeMesh(`rooster_eye_rim_${side}`, rimGeo, matRoseGold);
        rim.position.set(ex - sx * 0.004 * S, ey, ez);
        rim.rotation.y = sx * (Math.PI * 0.5 - 0.32);
        animGroup.add(rim);
    }
    eyeGeo.dispose();
    rimGeo.dispose();

    // 7. Layered Sculpted Wings (Subtle Hero Asymmetry: Right Wing Slightly Lifted)
    for (const side of ['l', 'r']) {
        const sx = side === 'l' ? 1 : -1;
        const liftBias = side === 'r' ? 0.07 : 0.0;

        const wingShell = markNamedPart(makeMesh(
            `rooster_wing_covert_${side}`,
            makeSmoothBlob(0.115 * S, { wSeg: 14, hSeg: 12, amp: 0.03, freq: 2.0, scaleX: 0.42, scaleY: 0.88, scaleZ: 1.38, seed: side === 'l' ? 51 : 57 }),
            matRoseGold
        ));
        wingShell.position.set(sx * 0.148 * S, L.bodyCenterY + 0.018 * S + liftBias * 0.12 * S, -0.015 * S);
        wingShell.rotation.set(-0.18 + liftBias, sx * -0.14, sx * (0.14 + liftBias));
        animGroup.add(wingShell);

        for (let fi = 0; fi < 4; fi++) {
            const frac = fi / 3;
            const fLen = (0.175 + frac * 0.045) * S;
            const wingFeather = makeMesh(
                `rooster_wing_feather_${side}_${fi + 1}`,
                makeFeatherGeo(fLen, 0.052 * S, 0.014 * S, {
                    segL: 5, ringPts: 6, droop: 0.022 * S, side, tipSharpness: 1.3, style: 'avian_organic'
                }),
                fi % 2 === 0 ? matGold : matRoseGold
            );
            wingFeather.position.set(
                sx * (0.152 - frac * 0.016) * S,
                L.bodyCenterY + (0.048 - frac * 0.044) * S + liftBias * 0.10 * S,
                (0.015 - frac * 0.032) * S
            );
            wingFeather.rotation.set(
                0.14 - frac * 0.12 + liftBias,
                Math.PI + sx * (0.18 - frac * 0.05),
                sx * (-0.18 - frac * 0.06)
            );
            animGroup.add(wingFeather);
        }
    }

    // Back Saddle Plumes (Enriches Back 3/4 & Top-Down Views)
    for (let si = -1; si <= 1; si++) {
        const saddlePlume = makeMesh(
            `rooster_saddle_plume_${si + 2}`,
            makeFeatherGeo(0.145 * S, 0.054 * S, 0.014 * S, {
                segL: 5, ringPts: 6, droop: 0.032 * S, tipSharpness: 1.25, style: 'plume_phoenix'
            }),
            si === 0 ? matGold : matRoseGold
        );
        saddlePlume.position.set(si * 0.042 * S, L.bodyCenterY + 0.125 * S, -0.095 * S);
        saddlePlume.rotation.set(0.32, Math.PI + si * 0.24, si * -0.14);
        animGroup.add(saddlePlume);
    }

    // 8. Dramatic Sweeping Sickle Tail Plumes (Driven by tailPlumeCount)
    for (let ti = 0; ti < L.tailPlumeCount; ti++) {
        const u = L.tailPlumeCount > 1 ? (ti / (L.tailPlumeCount - 1)) * 2 - 1 : 0;
        const absU = Math.abs(u);
        const yawSpread = u * 0.42;
        const arcH = (0.39 - absU * 0.10) * S;
        const backReach = (0.36 - absU * 0.06) * S;
        const rootY = L.bodyCenterY + 0.072 * S;
        const rootZ = -0.175 * S;

        const sinY = Math.sin(yawSpread);
        const cosY = Math.cos(yawSpread);
        const plumePts = [
            [u * 0.025 * S, rootY, rootZ],
            [sinY * 0.12 * S, rootY + arcH * 0.62, rootZ - cosY * 0.11 * S],
            [sinY * 0.24 * S, rootY + arcH * 1.00, rootZ - cosY * 0.22 * S],
            [sinY * 0.34 * S, rootY + arcH * 0.72, rootZ - cosY * backReach * 0.88],
            [sinY * 0.40 * S, rootY + arcH * 0.14, rootZ - cosY * backReach]
        ];
        const plumeGeo = makeTaperedTube(
            plumePts,
            [0.022 * S, 0.030 * S, 0.032 * S, 0.024 * S, 0.005 * S],
            20, 10,
            { profile: 'ribbon', aspect: 2.1, normalHint: [0, 1, 0] }
        );
        const plumeMesh = makeMesh(
            `rooster_tail_plume_${ti + 1}`,
            plumeGeo,
            ti % 2 === 0 ? matGold : matRoseGold
        );
        animGroup.add(plumeMesh);
    }

    // 9. Optional Orbiting Gilded Auspicious Halo Ring (ring_1_pivot)
    if (L.hasHaloRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.orbitY, -0.02 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const haloRingGeo = new THREE.TorusGeometry(L.rOrbit, 0.016 * S, 10, 36);
        const haloRing = makeMesh('rooster_auspicious_halo', haloRingGeo, matGold);
        haloRing.rotation.set(Math.PI * 0.5 + 0.28, 0, 0.16);
        haloRing.userData.allowFloat = true;
        ringPivot.add(haloRing);
        haloRingGeo.dispose();

        const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
        const euler = new THREE.Euler(Math.PI * 0.5 + 0.28, 0, 0.16);
        for (let bi = 0; bi < 6; bi++) {
            const ba = (bi / 6) * Math.PI * 2;
            const v = new THREE.Vector3(Math.cos(ba) * L.rOrbit, Math.sin(ba) * L.rOrbit, 0).applyEuler(euler);
            const bead = makeMesh(`halo_sun_bead_${bi + 1}`, beadGeo, bi % 2 === 0 ? matCore : matRoseGold, false);
            bead.position.set(v.x, v.y, v.z);
            bead.userData.allowFloat = true;
            ringPivot.add(bead);
        }
        beadGeo.dispose();
    }

    // 10. Showcase Socket & Analytical Collider
    addSocket('label_anchor', animGroup, [0, L.headY + L.rHead + 0.22 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_rooster_figurine', type: 'box', parentNode: animGroup, layer: 'prop' });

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