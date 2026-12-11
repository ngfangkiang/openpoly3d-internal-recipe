// Asset: bioluminescent_jellyfish | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2C aquatic_flyer) | Rig: aquatic_flyer | Pivot: center
// Vinyl-chibi abyssal medusa with watertight double-walled bell, glowing core, lateral fins, and skinned oral tail.

export const meta = {
    id: 'bioluminescent_jellyfish',
    name: 'Bioluminescent Jellyfish',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'bioluminescent_lure'],
    sceneTags: ['aquatic', 'jellyfish', 'bioluminescent', 'underwater', 'abyssal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_cyan', options: ['abyssal_cyan', 'moon_orchid', 'solar_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bellRadius: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.56, step: 0.02 },
        tentacleLength: { type: 'number', group: 'proportion', default: 1.15, min: 0.80, max: 1.55, step: 0.05 },
        crownStyle: { type: 'select', group: 'structure', default: 'scalloped_frill', options: ['scalloped_frill', 'radial_ribs', 'abyssal_crest'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Medusa',
            values: { colorway: 'abyssal_cyan', accentColor: '', bellRadius: 0.44, tentacleLength: 1.15, crownStyle: 'scalloped_frill', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Baby Moon Jelly',
            values: { colorway: 'moon_orchid', accentColor: '', bellRadius: 0.34, tentacleLength: 0.80, crownStyle: 'radial_ribs', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Elder Crown Jelly',
            values: { colorway: 'solar_amber', accentColor: '', bellRadius: 0.56, tentacleLength: 1.55, crownStyle: 'abyssal_crest', nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Midnight Biolume',
            values: { colorway: 'abyssal_cyan', accentColor: '#00E5FF', bellRadius: 0.46, tentacleLength: 1.25, crownStyle: 'scalloped_frill', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Orchid Royal Crest',
            values: { colorway: 'moon_orchid', accentColor: '#FF3B6B', bellRadius: 0.50, tentacleLength: 0.95, crownStyle: 'abyssal_crest', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['abyssal_angler_lantern', 'coral_reef_arch', 'deep_sea_manta', 'bioluminescent_anemone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeGroup, makeBonePivot, mountPivotAtLocal,
        makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeSmoothBlob, makeFaceted,
        buildStylizedEye, buildCreatureFin, makeSkinnedTube,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_cyan', 'moon_orchid', 'solar_amber'], 'abyssal_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bellRadius = clamp(options.bellRadius, 0.34, 0.56, 0.44);
    const tentacleLength = clamp(options.tentacleLength, 0.80, 1.55, 1.15);
    const crownStyle = pick(options.crownStyle, ['scalloped_frill', 'radial_ribs', 'abyssal_crest'], 'scalloped_frill');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bellRadius, tentacleLength, crownStyle, nightMode, scale: S });

    const PALETTES = {
        abyssal_cyan: {
            bell: '#7FD8F5', body: '#1F4E78', oral: '#5C7FD9', trim: '#2E8EA8',
            coral: '#D6A684', pearl: '#D6E8F2', glow: '#00E5FF', blush: '#FF7EA8'
        },
        moon_orchid: {
            bell: '#E0A8F5', body: '#4A2B6E', oral: '#B56AE0', trim: '#7E4BA8',
            coral: '#E5B9A8', pearl: '#F2E2F8', glow: '#FF3B6B', blush: '#FF8A80'
        },
        solar_amber: {
            bell: '#FAD28C', body: '#783622', oral: '#E07A3B', trim: '#B85D2A',
            coral: '#D4B58E', pearl: '#F7E7C6', glow: '#FF9E2C', blush: '#FF7043'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rBell: bellRadius * S,
        bellH: bellRadius * 0.94 * S,
        bellBaseY: 0.24 * S,
        rInner: bellRadius * 0.78 * S,
        innerH: bellRadius * 0.72 * S,
        rCore: bellRadius * 0.20 * S,
        rRim: bellRadius * 0.98 * S,
        finSpan: bellRadius * 0.68 * S,
        tentacleLen: tentacleLength * S,
        oralLen: tentacleLength * 0.78 * S,
        rEye: bellRadius * 0.135 * S
    });

    const matBell = makeMat('mat_jelly_bell', 'glass_clear', {
        color: pal.bell, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false,
        renderOrder: 4, transparentLayer: 'outer', hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.08
    });
    const matBody = makeMat('mat_jelly_body', 'organic_skin', {
        color: pal.body, roughness: 0.44, metalness: 0.04, microKind: 'hide_wrinkle'
    });
    const matOral = makeMat('mat_jelly_oral', 'cloth_accent', {
        color: pal.oral, roughness: 0.56, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTrim = makeMat('mat_jelly_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.36, metalness: 0.08, microKind: 'scales'
    });
    const matCoral = makeMat('mat_jelly_coral', 'stone_mineral', {
        color: pal.coral, roughness: 0.86, metalness: 0.02
    });
    const matPearl = makeMat('mat_jelly_pearl', 'metal_hardware', {
        color: pal.pearl, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBlush = makeMat('mat_jelly_blush', 'organic_skin', {
        color: pal.blush, roughness: 0.48, metalness: 0.02
    });
    const matGlow = makeMat('mat_jelly_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.48,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_jelly_bell) matByName.mat_jelly_bell.color.set(p.bell);
        if (matByName.mat_jelly_body) matByName.mat_jelly_body.color.set(p.body);
        if (matByName.mat_jelly_oral) matByName.mat_jelly_oral.color.set(p.oral);
        if (matByName.mat_jelly_trim) matByName.mat_jelly_trim.color.set(p.trim);
        if (matByName.mat_jelly_coral) matByName.mat_jelly_coral.color.set(p.coral);
        if (matByName.mat_jelly_pearl) matByName.mat_jelly_pearl.color.set(p.pearl);
        if (matByName.mat_jelly_blush) matByName.mat_jelly_blush.color.set(p.blush);
        if (matByName.mat_jelly_glow) {
            matByName.mat_jelly_glow.color.set(g);
            setDayEmissive(matByName.mat_jelly_glow, g, 0.48);
            setNightEmissive(matByName.mat_jelly_glow, g, 1.75);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-25, 25] }
    }));

    const bellGroup = makeGroup('jelly_bell_group');
    bodyPivot.add(bellGroup);

    // 1. Inner opaque vinyl mantle dome (watertight lathe)
    const innerPts = [
        [0, L.bellBaseY + 0.01 * S],
        [L.rInner * 0.52, L.bellBaseY + 0.01 * S],
        [L.rInner * 0.90, L.bellBaseY + 0.04 * S],
        [L.rInner * 1.00, L.bellBaseY + L.innerH * 0.26],
        [L.rInner * 0.96, L.bellBaseY + L.innerH * 0.56],
        [L.rInner * 0.78, L.bellBaseY + L.innerH * 0.82],
        [L.rInner * 0.44, L.bellBaseY + L.innerH * 0.96],
        [0, L.bellBaseY + L.innerH]
    ];
    const innerGeo = makeLatheProfile(innerPts, lodSeg(22, 14));
    const innerBell = markNamedPart(makeMesh('jelly_inner_mantle', innerGeo, matBody));
    bellGroup.add(innerBell);
    innerGeo.dispose();

    // 2. Watertight double-walled translucent outer glass bell
    const yB = L.bellBaseY;
    const hB = L.bellH;
    const rB = L.rBell;
    const outerBellPts = [
        [0, yB + hB * 0.84],
        [rB * 0.46, yB + hB * 0.79],
        [rB * 0.78, yB + hB * 0.58],
        [rB * 0.90, yB + hB * 0.24],
        [rB * 0.92, yB + 0.02 * S],
        [rB * 0.99, yB - 0.01 * S],
        [rB * 1.03, yB + hB * 0.14],
        [rB * 1.01, yB + hB * 0.42],
        [rB * 0.88, yB + hB * 0.72],
        [rB * 0.58, yB + hB * 0.93],
        [rB * 0.26, yB + hB * 0.99],
        [0, yB + hB]
    ];
    const outerBellGeo = makeLatheProfile(outerBellPts, lodSeg(26, 16));
    const outerBell = markNamedPart(makeMesh('jelly_outer_bell', outerBellGeo, matBell, false));
    bellGroup.add(outerBell);
    outerBellGeo.dispose();

    // 3. Sculpted bell rim collar & subumbrella ring
    const rimRingPts = [];
    const rimSegs = lodSeg(24, 16);
    for (let i = 0; i < rimSegs; i++) {
        const a = (i / rimSegs) * Math.PI * 2;
        const wave = Math.sin(a * 6) * 0.012 * S;
        rimRingPts.push([Math.cos(a) * L.rRim * 0.95, yB + 0.018 * S + wave, Math.sin(a) * L.rRim * 0.95]);
    }
    const rimGeo = makeTaperedTube(rimRingPts, 0.024 * S, lodSeg(32, 20), 6, { closed: true });
    bellGroup.add(markNamedPart(makeMesh('jelly_rim_collar', rimGeo, matTrim)));
    rimGeo.dispose();

    // 4. Bioluminescent Core Pivot & Horseshoe Gonad Rosette (visible inside bell)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', bodyPivot, [0, yB + hB * 0.34, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.8 }
    }));
    const coreGemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1));
    corePivot.add(markNamedPart(makeMesh('jelly_core_pearl', coreGemGeo, matGlow, false)));
    coreGemGeo.dispose();

    for (let rIdx = 0; rIdx < 2; rIdx++) {
        const ringPts = [];
        const rOrbit = L.rCore * (1.38 + rIdx * 0.28);
        for (let k = 0; k < 14; k++) {
            const a = (k / 14) * Math.PI * 2;
            ringPts.push([Math.cos(a) * rOrbit, Math.sin(a) * rOrbit * 0.35 * (rIdx === 0 ? 1 : -1), Math.sin(a) * rOrbit]);
        }
        const cRingGeo = makeTaperedTube(ringPts, 0.010 * S, 18, 6, { closed: true });
        corePivot.add(makeMesh(`jelly_core_ring_${rIdx}`, cRingGeo, matPearl));
        cRingGeo.dispose();
    }

    for (let gIdx = 0; gIdx < 4; gIdx++) {
        const ang = (gIdx / 4) * Math.PI * 2 + Math.PI * 0.25;
        const gPts = [];
        for (let s = 0; s <= 6; s++) {
            const u = (s / 6) * Math.PI * 1.35 - Math.PI * 0.675;
            const gx = Math.cos(ang) * L.rInner * 0.44 + Math.cos(ang + u) * L.rInner * 0.16;
            const gz = Math.sin(ang) * L.rInner * 0.44 + Math.sin(ang + u) * L.rInner * 0.16;
            const gy = yB + L.innerH * 0.72 + Math.cos(u) * 0.025 * S;
            gPts.push([gx, gy, gz]);
        }
        const gGeo = makeTaperedTube(gPts, [0.010 * S, 0.018 * S, 0.020 * S, 0.018 * S, 0.010 * S], 10, 6);
        bellGroup.add(makeMesh(`jelly_gonad_lobe_${gIdx}`, gGeo, matGlow, false));
        gGeo.dispose();
    }

    // 5. 8 Radial Bio-Canals & Rim Rhopalia Sensory Jewels
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        const canalPts = [
            [ca * L.rInner * 0.08, yB + L.innerH * 0.96, sa * L.rInner * 0.08],
            [ca * L.rInner * 0.56, yB + L.innerH * 0.84, sa * L.rInner * 0.56],
            [ca * L.rInner * 0.94, yB + L.innerH * 0.48, sa * L.rInner * 0.94],
            [ca * L.rRim * 0.95, yB + 0.02 * S, sa * L.rRim * 0.95]
        ];
        const canalGeo = makeTaperedTube(canalPts, [0.008 * S, 0.013 * S, 0.014 * S, 0.011 * S], 10, 6);
        bellGroup.add(makeMesh(`jelly_radial_canal_${i}`, canalGeo, matTrim));
        canalGeo.dispose();

        const jewelGeo = makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0));
        const jewel = makeMesh(`jelly_rhopalia_${i}`, jewelGeo, i % 2 === 0 ? matGlow : matPearl, false);
        jewel.position.set(ca * L.rRim * 0.97, yB + 0.014 * S, sa * L.rRim * 0.97);
        bellGroup.add(jewel);
        jewelGeo.dispose();
    }

    // 6. Stylized Vinyl Face on +Z Inner Mantle Front
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeRes = buildStylizedEye(`jelly_eye_${side}`, {
            radius: L.rEye, irisColor: glowHex, scleraColor: '#102136',
            pupilShape: 'round', highlightStyle: 'anime_dual', showLash: false, showEyelid: true,
            eyelidColor: pal.trim, skinMat: matBody
        });
        eyeRes.group.position.set(sgn * L.rInner * 0.34, yB + L.innerH * 0.42, L.rInner * 0.87);
        eyeRes.group.rotation.y = sgn * 0.34;
        bellGroup.add(eyeRes.group);

        const cheekGeo = makeSmoothBlob(L.rEye * 0.55, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.3, scaleY: 0.75, scaleZ: 0.45 });
        const cheek = makeMesh(`jelly_cheek_${side}`, cheekGeo, matBlush, false);
        cheek.position.set(sgn * L.rInner * 0.54, yB + L.innerH * 0.28, L.rInner * 0.80);
        cheek.rotation.y = sgn * 0.52;
        bellGroup.add(cheek);
        cheekGeo.dispose();
    }
    const smilePts = [
        [-0.042 * S, yB + L.innerH * 0.27, L.rInner * 0.95],
        [0, yB + L.innerH * 0.24, L.rInner * 0.97],
        [0.042 * S, yB + L.innerH * 0.27, L.rInner * 0.95]
    ];
    const smileGeo = makeTaperedTube(smilePts, 0.008 * S, 8, 6);
    bellGroup.add(makeMesh('jelly_mouth_smile', smileGeo, matPearl));
    smileGeo.dispose();

    // 7. Hero Asymmetry: Upper-Left Bioluminescent Angler Bud + Rear-Right Coral Pearl Cluster
    const budPts = [
        [L.rBell * 0.36, yB + hB * 0.78, L.rBell * 0.22],
        [L.rBell * 0.56, yB + hB * 1.06, L.rBell * 0.34],
        [L.rBell * 0.68, yB + hB * 1.14, L.rBell * 0.46],
        [L.rBell * 0.74, yB + hB * 1.02, L.rBell * 0.54]
    ];
    const budStalkGeo = makeTaperedTube(budPts, [0.016 * S, 0.011 * S, 0.008 * S, 0.006 * S], 12, 6);
    bellGroup.add(markNamedPart(makeMesh('jelly_asym_lure_stalk', budStalkGeo, matTrim)));
    budStalkGeo.dispose();

    const budBulbGeo = makeFaceted(new THREE.OctahedronGeometry(0.040 * S, 1));
    const budBulb = markNamedPart(makeMesh('jelly_asym_lure_bulb', budBulbGeo, matGlow, false));
    budBulb.position.set(L.rBell * 0.74, yB + hB * 1.00, L.rBell * 0.54);
    bellGroup.add(budBulb);
    budBulbGeo.dispose();

    for (let cIdx = 0; cIdx < 3; cIdx++) {
        const cAng = -Math.PI * 0.72 + cIdx * 0.14;
        const cRad = (0.042 - cIdx * 0.008) * S;
        const cGeo = makeSmoothBlob(cRad, { wSeg: 10, hSeg: 8, amp: 0.14, seed: 41 + cIdx * 7 });
        const coralMesh = makeMesh(`jelly_asym_coral_${cIdx}`, cGeo, cIdx === 1 ? matPearl : matCoral);
        coralMesh.position.set(
            Math.cos(cAng) * L.rRim * 0.94,
            yB + 0.05 * S + cIdx * 0.028 * S,
            Math.sin(cAng) * L.rRim * 0.94
        );
        bellGroup.add(coralMesh);
        cGeo.dispose();
    }

    // 8. Structural Knob (`crownStyle`) — Adds/Removes Distinct Silhouette Meshes
    if (crownStyle === 'scalloped_frill') {
        const petalCount = 12;
        for (let i = 0; i < petalCount; i++) {
            const a = (i / petalCount) * Math.PI * 2;
            const pGeo = makeCurvedPatch(L.rRim * 0.44, 0.14 * S, 0.014 * S, 1.4 / L.rRim, 0.6, { segX: 6, segY: 5, oval: 0.9 });
            const petal = makeMesh(`jelly_frill_lappet_${i}`, pGeo, i % 2 === 0 ? matOral : matTrim);
            petal.position.set(Math.cos(a) * L.rRim * 0.95, yB - 0.03 * S, Math.sin(a) * L.rRim * 0.95);
            petal.rotation.y = -a + Math.PI * 0.5;
            petal.rotation.x = 0.22 + (rand() - 0.5) * 0.08;
            bellGroup.add(petal);
            pGeo.dispose();
        }
    } else if (crownStyle === 'radial_ribs') {
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
            const ca = Math.cos(a);
            const sa = Math.sin(a);
            const archPts = [
                [ca * L.rBell * 0.12, yB + hB * 0.98, sa * L.rBell * 0.12],
                [ca * L.rBell * 0.66, yB + hB * 0.94, sa * L.rBell * 0.66],
                [ca * L.rBell * 1.04, yB + hB * 0.52, sa * L.rBell * 1.04],
                [ca * L.rRim * 0.98, yB + 0.02 * S, sa * L.rRim * 0.98]
            ];
            const ribGeo = makeTaperedTube(archPts, [0.014 * S, 0.022 * S, 0.020 * S, 0.012 * S], 12, 6, { profile: 'd_trim', normalHint: [ca, 0.4, sa] });
            bellGroup.add(makeMesh(`jelly_crown_rib_${i}`, ribGeo, matPearl));
            ribGeo.dispose();
        }
    } else {
        const spirePts = [
            [0, yB + hB * 0.90],
            [L.rBell * 0.30, yB + hB * 0.92],
            [L.rBell * 0.24, yB + hB * 1.06],
            [L.rBell * 0.12, yB + hB * 1.24],
            [L.rBell * 0.05, yB + hB * 1.42],
            [0, yB + hB * 1.48]
        ];
        const spireGeo = makeLatheProfile(spirePts, lodSeg(16, 10));
        bellGroup.add(markNamedPart(makeMesh('jelly_abyssal_crown_spire', spireGeo, matTrim)));
        spireGeo.dispose();

        const crownRingPts = [];
        for (let k = 0; k < 16; k++) {
            const a = (k / 16) * Math.PI * 2;
            crownRingPts.push([Math.cos(a) * L.rBell * 0.28, yB + hB * 1.04 + Math.sin(a * 4) * 0.016 * S, Math.sin(a) * L.rBell * 0.28]);
        }
        const crownRingGeo = makeTaperedTube(crownRingPts, 0.016 * S, 20, 6, { closed: true });
        bellGroup.add(makeMesh('jelly_abyssal_crown_ring', crownRingGeo, matPearl));
        crownRingGeo.dispose();

        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            const lapGeo = makeCurvedPatch(L.rRim * 0.48, 0.22 * S, 0.016 * S, 1.2 / L.rRim, 0.7, { segX: 6, segY: 5, oval: 0.85 });
            const lap = makeMesh(`jelly_crest_lappet_${i}`, lapGeo, matOral);
            lap.position.set(Math.cos(a) * L.rRim * 0.96, yB - 0.06 * S, Math.sin(a) * L.rRim * 0.96);
            lap.rotation.y = -a + Math.PI * 0.5;
            lap.rotation.x = 0.18;
            bellGroup.add(lap);
            lapGeo.dispose();
        }
    }

    // 9. Articulated Lateral Mantle Fins (`fin_l_pivot` / `fin_r_pivot` per aquatic_flyer contract)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, [sgn * L.rBell * 0.90, yB + hB * 0.30, -0.02 * S], {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-28, 28], z: [-32, 32] }
        }));
        buildCreatureFin(`jelly_mantle_fin_${side}`, null, matOral, {
            scale: S, placement: `pectoral_${side}`, zStart: 0.12 * S, zEnd: -0.14 * S,
            finSpan: L.finSpan, sweepBack: 0.18 * S, thickness: 0.020 * S, embed: 0.04 * S,
            rayCount: 4, rayMat: matTrim, parent: finPivot
        });
    }

    // 10. Skinned Central Oral Tail (`tail_pivot -> tail_1_bone..tail_4_bone`) + 4 Ruffled Oral Arms
    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, yB + 0.04 * S, 0], {
        role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-30, 30], z: [-30, 30] }
    }));

    const centralPts = [
        [0, 0.04 * S, 0],
        [0.03 * S, -L.oralLen * 0.25, -0.02 * S],
        [-0.04 * S, -L.oralLen * 0.55, 0.03 * S],
        [0.02 * S, -L.oralLen * 0.82, -0.03 * S],
        [0, -L.oralLen, 0.02 * S]
    ];
    const centralTail = makeSkinnedTube('jelly_central_oral_tail', centralPts, [0.056 * S, 0.048 * S, 0.036 * S, 0.022 * S, 0.008 * S], matOral, {
        boneCount: 4, bonePrefix: 'tail', parent: tailPivot, pinRoot: true,
        tubularSeg: lodSeg(20, 12), radialSeg: lodSeg(8, 6), profile: 'ribbon', aspect: 2.3, normalHint: [0, 0, 1]
    });
    for (const b of centralTail.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-28, 28], z: [-28, 28] } });
    }

    const tentacleGroup = makeGroup('jelly_tentacle_group');
    tailPivot.add(tentacleGroup);

    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        const rStart = L.rInner * 0.34;
        const oLen = L.oralLen * (0.86 + (i % 2) * 0.12);
        const oPts = [
            [ca * rStart, 0.03 * S, sa * rStart],
            [ca * (rStart + 0.08 * S) - sa * 0.04 * S, -oLen * 0.30, sa * (rStart + 0.08 * S) + ca * 0.04 * S],
            [ca * (rStart + 0.04 * S) + sa * 0.05 * S, -oLen * 0.65, sa * (rStart + 0.04 * S) - ca * 0.05 * S],
            [ca * (rStart + 0.10 * S), -oLen, sa * (rStart + 0.10 * S)]
        ];
        const oGeo = makeTaperedTube(oPts, [0.038 * S, 0.030 * S, 0.020 * S, 0.007 * S], lodSeg(16, 10), 6, {
            profile: 'ribbon', aspect: 2.5, normalHint: [ca, 0, sa]
        });
        tentacleGroup.add(makeMesh(`jelly_oral_arm_${i}`, oGeo, matOral));
        oGeo.dispose();
    }

    // 11. 8 Trailing Marginal Tentacles with Embedded Bioluminescent Nematocyst Beads
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        const isPrimary = i % 2 === 0;
        const rBase = L.rRim * 0.80;
        const tLen = L.tentacleLen * (isPrimary ? 1.0 : 0.68) * (0.94 + rand() * 0.12);
        const swayA = (isPrimary ? 0.09 : 0.06) * S;
        const swayB = (isPrimary ? -0.07 : 0.05) * S;
        const tPts = [
            [ca * rBase, 0.02 * S, sa * rBase],
            [ca * (rBase + swayA) - sa * 0.04 * S, -tLen * 0.32, sa * (rBase + swayA) + ca * 0.04 * S],
            [ca * (rBase + swayB) + sa * 0.05 * S, -tLen * 0.68, sa * (rBase + swayB) - ca * 0.05 * S],
            [ca * (rBase + swayA * 0.6), -tLen, sa * (rBase + swayA * 0.6)]
        ];
        const rBaseTube = (isPrimary ? 0.017 : 0.011) * S;
        const tGeo = makeTaperedTube(tPts, [rBaseTube, rBaseTube * 0.78, rBaseTube * 0.52, 0.004 * S], lodSeg(16, 10), 6);
        tentacleGroup.add(makeMesh(`jelly_tentacle_${i}`, tGeo, isPrimary ? matTrim : matBody));
        tGeo.dispose();

        if (isPrimary) {
            for (let bIdx = 1; bIdx <= 3; bIdx++) {
                const pt = tPts[bIdx];
                const bRad = (0.020 - bIdx * 0.003) * S;
                const beadGeo = makeFaceted(new THREE.OctahedronGeometry(bRad, 0));
                const bead = makeMesh(`jelly_tentacle_bead_${i}_${bIdx}`, beadGeo, matGlow, false);
                bead.position.set(pt[0], pt[1], pt[2]);
                tentacleGroup.add(bead);
                beadGeo.dispose();
            }
        }
    }

    // 12. Sockets & Analytical Colliders
    addSocket('head_top', bodyPivot, [0, yB + hB + 0.02 * S, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', bodyPivot, [0, yB + L.innerH * 0.24, L.rInner * 0.99], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('core_fx', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider(bellGroup, { name: 'col_jelly_bell', type: 'sphere', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider(tentacleGroup, { name: 'col_jelly_tentacles', type: 'capsule', axis: 'y', parentNode: tailPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            tailLength: Number(L.tentacleLen.toFixed(4)),
            wingSpan: Number((L.rBell * 2 + L.finSpan * 2).toFixed(4))
        }
    });
}