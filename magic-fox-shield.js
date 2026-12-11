// Asset: magic_fox_shield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (aegis_shield) | Rig: handheld_showcase | Pivot: grip-center (+Z face)
// Sculpted Kitsune-crest enamel & brass shield with rotating spirit core, rear straps, and skinned tail tassel

export const meta = {
    id: 'magic_fox_shield',
    name: 'Magic Fox Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'energy_core', 'arcane_ward'],
    sceneTags: ['shield', 'fox', 'kitsune', 'magic', 'fantasy', 'arcane', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldHeight: { type: 'number', group: 'proportion', default: 0.82, min: 0.62, max: 0.98, step: 0.06 },
        earCrestStyle: { type: 'select', group: 'structure', default: 'kitsune_twin', options: ['kitsune_twin', 'royal_halo', 'sleek_buckler'] },
        hasSpiritTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Kitsune Solar Aegis', values: { rarity: 'legendary', accentColor: '', shieldHeight: 0.82, earCrestStyle: 'kitsune_twin', hasSpiritTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Swift Fox Buckler', values: { rarity: 'rare', accentColor: '', shieldHeight: 0.62, earCrestStyle: 'sleek_buckler', hasSpiritTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Nine-Tail Sovereign', values: { rarity: 'legendary', accentColor: '', shieldHeight: 0.98, earCrestStyle: 'royal_halo', hasSpiritTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Spiritfire Night Ward', values: { rarity: 'epic', accentColor: '#00E5FF', shieldHeight: 0.86, earCrestStyle: 'kitsune_twin', hasSpiritTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Astral Halo Shield', values: { rarity: 'epic', accentColor: '#FF3B6B', shieldHeight: 0.74, earCrestStyle: 'royal_halo', hasSpiritTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['kitsune_spirit_staff', 'fox_mask_helm', 'golden_aegis_greatsword', 'spirit_fox_companion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldHeight = clamp(options.shieldHeight, 0.62, 0.98, 0.82);
    const earCrestStyle = pick(options.earCrestStyle, ['kitsune_twin', 'royal_halo', 'sleek_buckler'], 'kitsune_twin');
    const hasSpiritTassel = options.hasSpiritTassel !== undefined ? Boolean(options.hasSpiritTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldHeight, earCrestStyle, hasSpiritTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { body: '#DCE8F5', rim: '#B8C4D0', inner: '#3A414A', fur: '#2F6FD6', leather: '#523828', glow: '#00E5FF' },
        epic: { body: '#3B345C', rim: '#C8A8E8', inner: '#282438', fur: '#8B42C8', leather: '#422B3B', glow: '#FF3B6B' },
        legendary: { body: '#FFF6E5', rim: '#D4A24C', inner: '#3A414A', fur: '#D6453A', leather: '#5A3A22', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        shieldH: shieldHeight * S,
        shieldW: shieldHeight * 0.78 * S,
        coreThickZ: 0.036 * S,
        faceThickZ: 0.022 * S,
        rimThickZ: 0.030 * S,
        backPlateZ: 0.072 * S,
        gripLen: 0.22 * S,
        rGrip: 0.022 * S,
        rBoss: 0.078 * S,
        rCore: 0.044 * S,
        rHalo: 0.145 * S,
        rRivet: 0.013 * S,
        rRing: 0.024 * S
    });

    const halfW = L.shieldW * 0.5;
    const halfH = L.shieldH * 0.5;
    const coreCenterZ = L.backPlateZ + L.coreThickZ * 0.5;
    const faceCenterZ = L.backPlateZ + L.coreThickZ + L.faceThickZ * 0.5 - 0.004 * S;
    const faceFrontZ = faceCenterZ + L.faceThickZ * 0.5;
    const rimCenterZ = faceCenterZ + 0.010 * S;

    const matBody = makeMat('mat_shield_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.06, aoMode: 'warm'
    });
    const matRim = makeMat('mat_shield_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matInner = makeMat('mat_shield_inner', 'metal_hardware', {
        color: pal.inner, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80
    });
    const matFur = makeMat('mat_fox_fur', 'cloth_accent', {
        color: pal.fur, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_shield_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matGem = makeMat('mat_fox_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shield_body) matByName.mat_shield_body.color.set(p.body);
        if (matByName.mat_shield_rim) matByName.mat_shield_rim.color.set(p.rim);
        if (matByName.mat_shield_inner) matByName.mat_shield_inner.color.set(p.inner);
        if (matByName.mat_fox_fur) matByName.mat_fox_fur.color.set(p.fur);
        if (matByName.mat_shield_leather) matByName.mat_shield_leather.color.set(p.leather);
        if (matByName.mat_fox_gem) {
            matByName.mat_fox_gem.color.set(g);
            setDayEmissive(matByName.mat_fox_gem, g, 0.35);
            setNightEmissive(matByName.mat_fox_gem, g, 1.45);
        }
    });

    // Shared fox-kite contour generator (10-point symmetrical fox head silhouette)
    const makeFoxShieldPts = (sx, sy) => [
        [0, halfH * 0.94 * sy],
        [halfW * 0.58 * sx, halfH * 0.84 * sy],
        [halfW * 0.96 * sx, halfH * 0.42 * sy],
        [halfW * 1.00 * sx, halfH * 0.08 * sy],
        [halfW * 0.76 * sx, -halfH * 0.34 * sy],
        [halfW * 0.38 * sx, -halfH * 0.76 * sy],
        [0, -halfH * 1.00 * sy],
        [-halfW * 0.38 * sx, -halfH * 0.76 * sy],
        [-halfW * 0.76 * sx, -halfH * 0.34 * sy],
        [-halfW * 1.00 * sx, halfH * 0.08 * sy],
        [-halfW * 0.96 * sx, halfH * 0.42 * sy],
        [-halfW * 0.58 * sx, halfH * 0.84 * sy]
    ];

    // Layer 1: Dark Iron Structural Core Plate
    const coreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeFoxShieldPts(1.0, 1.0), L.coreThickZ, 0.010 * S, {
        axis: 'z', cornerRadius: 0.026 * S, bevelSegments: 2
    }), 0.12);
    const coreMesh = markNamedPart(makeMesh('shield_core_plate', coreGeo, matInner));
    coreMesh.position.set(0, 0, coreCenterZ);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    // Layer 2: Front Lacquered Enamel Faceplate & Chunky Gilded Rim Frame
    const faceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeFoxShieldPts(0.90, 0.91), L.faceThickZ, 0.008 * S, {
        axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2
    }), 0.10);
    const faceMesh = markNamedPart(makeMesh('shield_enamel_face', faceGeo, matBody));
    faceMesh.position.set(0, 0, faceCenterZ);
    animGroup.add(faceMesh);
    faceGeo.dispose();

    const rimOuterPts = makeFoxShieldPts(1.03, 1.02);
    const rimHolePts = makeFoxShieldPts(0.84, 0.85).reverse();
    const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rimOuterPts, L.rimThickZ, 0.010 * S, {
        axis: 'z', cornerRadius: 0.024 * S, bevelSegments: 2, holes: [rimHolePts]
    }), 0.16);
    const rimMesh = markNamedPart(makeMesh('shield_outer_rim', rimGeo, matRim));
    rimMesh.position.set(0, 0, rimCenterZ);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    // 6 Chunky Domed Rim Rivets
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetCoords = [
        [halfW * 0.54, halfH * 0.78], [-halfW * 0.54, halfH * 0.78],
        [halfW * 0.90, halfH * 0.14], [-halfW * 0.90, halfH * 0.14],
        [halfW * 0.46, -halfH * 0.62], [-halfW * 0.46, -halfH * 0.62]
    ];
    for (const [idx, [rx, ry]] of rivetCoords.entries()) {
        const riv = makeMesh(`shield_rim_rivet_${idx + 1}`, rivetGeo, matRim);
        riv.position.set(rx, ry, rimCenterZ + L.rimThickZ * 0.52);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // Layer 3: Sculpted 3D Kitsune Mask Relief (Brows, Cheek Plates, Snout Ridge, Slit Eyes & Heraldry Decal)
    const heraldryMat = makeCanvasDecal('mat_fox_heraldry', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.rim;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = pal.fur;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        for (let k = 0; k < 3; k++) {
            const ang = (k * Math.PI * 2) / 3 - Math.PI * 0.5;
            const px = cx + Math.cos(ang) * w * 0.20;
            const py = cy + Math.sin(ang) * h * 0.20;
            ctx2d.beginPath();
            ctx2d.arc(px, py, w * 0.065, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.30, metalness: 0.24 });
    mountSurfaceDecal('shield_crest_decal', faceMesh, heraldryMat, [L.shieldW * 0.48, L.shieldW * 0.48], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.04 * S], conformToSurface: 'auto', parent: animGroup
    });

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const browPts = [
            [sgn * 0.03 * S, 0.14 * S],
            [sgn * halfW * 0.56, 0.22 * S],
            [sgn * halfW * 0.72, 0.11 * S],
            [sgn * halfW * 0.46, 0.05 * S],
            [sgn * 0.05 * S, 0.08 * S]
        ];
        const browGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sgn > 0 ? browPts : browPts.slice().reverse(), 0.022 * S, 0.007 * S, {
            axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
        }), 0.15);
        const browMesh = markNamedPart(makeMesh(`fox_brow_${side}`, browGeo, matRim));
        browMesh.position.set(0, 0, faceFrontZ + 0.008 * S);
        animGroup.add(browMesh);
        browGeo.dispose();

        const eyePts = [
            [sgn * 0.06 * S, 0.02 * S],
            [sgn * halfW * 0.44, 0.09 * S],
            [sgn * halfW * 0.54, 0.02 * S],
            [sgn * halfW * 0.34, -0.04 * S],
            [sgn * 0.09 * S, -0.02 * S]
        ];
        const eyeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sgn > 0 ? eyePts : eyePts.slice().reverse(), 0.018 * S, 0.005 * S, {
            axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
        }), 0.12);
        const eyeMesh = markNamedPart(makeMesh(`fox_eye_inlay_${side}`, eyeGeo, matGem, false));
        eyeMesh.position.set(0, 0, faceFrontZ + 0.006 * S);
        animGroup.add(eyeMesh);
        eyeGeo.dispose();

        const whiskerPts = [
            [sgn * halfW * 0.34, -0.10 * S],
            [sgn * halfW * 0.72, -0.06 * S],
            [sgn * halfW * 0.64, -0.18 * S],
            [sgn * halfW * 0.28, -0.20 * S]
        ];
        const whiskerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sgn > 0 ? whiskerPts : whiskerPts.slice().reverse(), 0.016 * S, 0.005 * S, {
            axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
        }), 0.10);
        const whiskerMesh = makeMesh(`fox_cheek_mark_${side}`, whiskerGeo, matFur);
        whiskerMesh.position.set(0, 0, faceFrontZ + 0.006 * S);
        animGroup.add(whiskerMesh);
        whiskerGeo.dispose();
    }

    // Sculpted Fox Snout Bridge & Nose Tip
    const snoutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.22 * S, 0.036 * S, 0.016 * S, 2, 2.4, 1.35), 0.14);
    const snoutMesh = markNamedPart(makeMesh('fox_snout_bridge', snoutGeo, matBody));
    snoutMesh.position.set(0, -halfH * 0.34, faceFrontZ + 0.010 * S);
    animGroup.add(snoutMesh);
    snoutGeo.dispose();

    const noseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.056 * S, 0.038 * S, 0.016 * S, 2, 2.5, 1.3), 0.16);
    const noseMesh = markNamedPart(makeMesh('fox_nose_tip', noseGeo, matInner));
    noseMesh.position.set(0, -halfH * 0.62, faceFrontZ + 0.018 * S);
    animGroup.add(noseMesh);
    noseGeo.dispose();

    // Asymmetric Kitsune Spirit-Flame Charm on Upper-Left Shoulder
    const charmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.042 * S, 0.022 * S], [0.068 * S, 0.072 * S], [0.026 * S, 0.056 * S], [-0.014 * S, 0.034 * S]
    ], 0.016 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.14);
    const charmMesh = markNamedPart(makeMesh('fox_asymmetric_spirit_charm', charmGeo, matFur));
    charmMesh.position.set(halfW * 0.44, halfH * 0.56, rimCenterZ + L.rimThickZ * 0.46);
    animGroup.add(charmMesh);
    charmGeo.dispose();

    // Dynamic Structure Knob: earCrestStyle ('kitsune_twin' | 'royal_halo' | 'sleek_buckler')
    if (earCrestStyle === 'kitsune_twin' || earCrestStyle === 'royal_halo') {
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const earOuterPts = [
                [sgn * halfW * 0.24, halfH * 0.72],
                [sgn * halfW * 0.68, halfH * 0.64],
                [sgn * halfW * 0.88, halfH * 1.24],
                [sgn * halfW * 0.48, halfH * 1.06]
            ];
            const earOuterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sgn > 0 ? earOuterPts : earOuterPts.slice().reverse(), 0.034 * S, 0.009 * S, {
                axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
            }), 0.16);
            const earOuter = markNamedPart(makeMesh(`fox_ear_crest_${side}`, earOuterGeo, matRim));
            earOuter.position.set(0, 0, coreCenterZ + 0.006 * S);
            animGroup.add(earOuter);
            earOuterGeo.dispose();

            const earInnerPts = [
                [sgn * halfW * 0.34, halfH * 0.78],
                [sgn * halfW * 0.60, halfH * 0.74],
                [sgn * halfW * 0.76, halfH * 1.12],
                [sgn * halfW * 0.48, halfH * 0.98]
            ];
            const earInnerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sgn > 0 ? earInnerPts : earInnerPts.slice().reverse(), 0.020 * S, 0.006 * S, {
                axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
            }), 0.10);
            const earInner = makeMesh(`fox_ear_tuft_${side}`, earInnerGeo, matFur);
            earInner.position.set(0, 0, coreCenterZ + 0.020 * S);
            animGroup.add(earInner);
            earInnerGeo.dispose();

            const cheekFlangePts = [
                [sgn * halfW * 0.86, halfH * 0.24],
                [sgn * halfW * 1.18, halfH * 0.08],
                [sgn * halfW * 1.06, -halfH * 0.16],
                [sgn * halfW * 0.80, -halfH * 0.14]
            ];
            const cheekFlangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sgn > 0 ? cheekFlangePts : cheekFlangePts.slice().reverse(), 0.028 * S, 0.008 * S, {
                axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
            }), 0.14);
            const cheekFlange = makeMesh(`fox_cheek_flange_${side}`, cheekFlangeGeo, matRim);
            cheekFlange.position.set(0, 0, coreCenterZ + 0.004 * S);
            animGroup.add(cheekFlange);
            cheekFlangeGeo.dispose();
        }
    } else {
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.056 * S, 0.044 * S, 0.014 * S, 2, 2.5), 0.15);
            const cap = makeMesh(`buckler_shoulder_cap_${side}`, capGeo, matRim);
            cap.position.set(sgn * halfW * 0.54, halfH * 0.82, coreCenterZ + 0.008 * S);
            cap.rotation.z = -sgn * 0.24;
            animGroup.add(cap);
            capGeo.dispose();
        }
    }

    // Layer 4: Central Boss Bezel, Rotating Energy Core & Optional Royal Halo Ring
    const bossY = halfH * 0.34;
    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBoss * 1.05, 0], [L.rBoss, 0.016 * S], [L.rBoss * 0.72, 0.032 * S], [L.rBoss * 0.56, 0.024 * S], [0, 0.020 * S]
    ], 16), 0.14);
    const bossMesh = markNamedPart(makeMesh('shield_boss_bezel', bossGeo, matRim));
    bossMesh.position.set(0, bossY, faceFrontZ - 0.004 * S);
    bossMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(bossMesh);
    bossGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, bossY, faceFrontZ + 0.034 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    const gemMesh = makeMesh('shield_core_gem', gemGeo, matGem, false);
    gemMesh.scale.set(1.0, 1.18, 0.72);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    if (earCrestStyle === 'royal_halo') {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, bossY, faceFrontZ + 0.030 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: -12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const haloOuterPts = [];
        const haloInnerPts = [];
        const segs = 16;
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            const rOut = L.rHalo + (i % 4 === 0 ? 0.024 * S : 0);
            haloOuterPts.push([Math.cos(a) * rOut, Math.sin(a) * rOut]);
            haloInnerPts.push([Math.cos(a) * (L.rHalo - 0.020 * S), Math.sin(a) * (L.rHalo - 0.020 * S)]);
        }
        const haloGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(haloOuterPts, 0.014 * S, 0.004 * S, {
            axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2, holes: [haloInnerPts.reverse()]
        }), 0.16);
        const haloMesh = makeMesh('shield_royal_halo_ring', haloGeo, matRim);
        haloMesh.userData.allowFloat = true;
        ringPivot.add(haloMesh);
        haloGeo.dispose();

        const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
        for (const sgn of [-1, 1]) {
            const orb = makeMesh(`orb_${sgn > 0 ? 'l' : 'r'}`, orbGeo, matGem, false);
            orb.position.set(sgn * (L.rHalo + 0.018 * S), 0, 0);
            orb.userData.allowFloat = true;
            ringPivot.add(orb);
        }
        orbGeo.dispose();
    }

    // Layer 5: Rear (-Z) Ergonomic Grip (centered at [0,0,0]), Forged Brackets, Arm Pad, Forearm Strap & Ribs
    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matRim, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'shield_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const gripTopY = gripRes.topY - 0.010 * S;
    const gripBotY = gripRes.pommelBottomY + 0.032 * S;
    animGroup.add(makeStrutBetween('shield_grip_bracket_top', [0, gripTopY, 0], [0, gripTopY + 0.028 * S, L.backPlateZ + 0.014 * S], [0.014 * S, 0.018 * S], matRim, { embed: 0.012 * S }));
    animGroup.add(makeStrutBetween('shield_grip_bracket_bot', [0, gripBotY, 0], [0, gripBotY - 0.028 * S, L.backPlateZ + 0.014 * S], [0.014 * S, 0.018 * S], matRim, { embed: 0.012 * S }));

    // Rear Iron Reinforcing Cross-Ribs
    const ribHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shieldW * 0.72, 0.038 * S, 0.018 * S, 0.006 * S, 2, 2.5), 0.12);
    const ribH = makeMesh('shield_back_rib_horiz', ribHGeo, matRim);
    ribH.position.set(0, 0.02 * S, L.backPlateZ - 0.004 * S);
    animGroup.add(ribH);
    ribHGeo.dispose();

    const ribVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.shieldH * 0.72, 0.018 * S, 0.006 * S, 2, 2.5), 0.12);
    const ribV = makeMesh('shield_back_rib_vert', ribVGeo, matRim);
    ribV.position.set(0, -0.02 * S, L.backPlateZ - 0.002 * S);
    animGroup.add(ribV);
    ribVGeo.dispose();

    // Rear Quilted Leather Arm Pad & Forearm Strap on -X side
    const padX = -halfW * 0.42;
    const padGeo = makeRoundedBox(0.115 * S, 0.22 * S, 0.028 * S, 0.012 * S, 2, 2.4);
    const padMesh = markNamedPart(makeMesh('shield_rear_arm_pad', padGeo, matLeather));
    padMesh.position.set(padX, 0.02 * S, L.backPlateZ - 0.010 * S);
    animGroup.add(padMesh);
    padGeo.dispose();

    const strapGeo = makeTaperedTube([
        [padX, 0.11 * S, L.backPlateZ + 0.006 * S],
        [padX, 0.095 * S, L.backPlateZ - 0.056 * S],
        [padX, 0.02 * S, L.backPlateZ - 0.074 * S],
        [padX, -0.055 * S, L.backPlateZ - 0.056 * S],
        [padX, -0.07 * S, L.backPlateZ + 0.006 * S]
    ], 0.018 * S, 16, 8, { profile: 'strap', aspect: 0.34, normalHint: [0, 0, -1] });
    const strapMesh = markNamedPart(makeMesh('shield_forearm_strap', strapGeo, matLeather));
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.016 * S, 0.005 * S, 2, 2.5), 0.14);
    const buckleMesh = makeMesh('shield_strap_buckle', buckleGeo, matRim);
    buckleMesh.position.set(padX, 0.02 * S, L.backPlateZ - 0.076 * S);
    animGroup.add(buckleMesh);
    buckleGeo.dispose();

    // Optional Skinned Fox-Tail Spirit Tassel at Bottom Apex
    if (hasSpiritTassel) {
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.007 * S, 6, 12);
        const apexRing = makeMesh('shield_apex_ring', ringGeo, matRim);
        apexRing.position.set(0, -halfH - 0.010 * S, coreCenterZ);
        animGroup.add(apexRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -halfH - 0.018 * S, coreCenterZ], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('shield_spirit_tassel', [
            [0, 0, 0],
            [0.010 * S, -0.055 * S, -0.012 * S],
            [0.016 * S, -0.115 * S, -0.018 * S],
            [0.006 * S, -0.152 * S, -0.010 * S]
        ], [0.016 * S, 0.030 * S, 0.022 * S, 0.006 * S], matFur, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.45
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // Standard Sockets & Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, bossY, faceFrontZ + 0.070 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_shield_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}