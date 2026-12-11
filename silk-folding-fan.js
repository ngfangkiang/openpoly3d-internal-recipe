// Asset: silk_folding_fan | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center

export const meta = {
    id: 'silk_folding_fan',
    name: 'Silk Folding Fan',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'foldable_fan', 'energy_core'],
    sceneTags: ['weapon', 'fan', 'silk_fan', 'folding_fan', 'eastern', 'mage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spreadDeg: { type: 'number', group: 'proportion', default: 128, min: 76, max: 152, step: 12 },
        ribCount: { type: 'number', group: 'structure', default: 9, min: 7, max: 13, step: 2 },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vermilion Court Fan', values: { rarity: 'legendary', accentColor: '', spreadDeg: 128, ribCount: 9, hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Celadon Pocket Fan', values: { rarity: 'rare', accentColor: '', spreadDeg: 80, ribCount: 7, hasPommelTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Imperial Grand War Fan', values: { rarity: 'legendary', accentColor: '', spreadDeg: 152, ribCount: 13, hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Lotus Fan', values: { rarity: 'epic', accentColor: '#00E5FF', spreadDeg: 132, ribCount: 11, hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Plum Blossom Duel Fan', values: { rarity: 'epic', accentColor: '#FF9E2C', spreadDeg: 104, ribCount: 9, hasPommelTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['imperial_jade_hairpin', 'lacquered_fan_stand', 'celadon_tea_vessel', 'golden_vinyl_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spreadDeg = clamp(options.spreadDeg, 76, 152, 128);
    const rawRibs = clampInt(options.ribCount, 7, 13, 9);
    const ribCount = rawRibs % 2 === 0 ? rawRibs + 1 : rawRibs;
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, spreadDeg, ribCount, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: {
            silk: '#E2F2EC', guard: '#6E4726', bamboo: '#B38756', metal: '#B8C4D0',
            grip: '#344B66', tassel: '#2F6FD6', blossom: '#4F9BD9', ink: '#2F4654', glow: '#00E5FF'
        },
        epic: {
            silk: '#F6EBF7', guard: '#43253D', bamboo: '#8C624A', metal: '#D4A24C',
            grip: '#56294E', tassel: '#9C3B7E', blossom: '#E34B88', ink: '#3B2840', glow: '#FF3B6B'
        },
        legendary: {
            silk: '#FFF5E4', guard: '#5C2220', bamboo: '#A67244', metal: '#D4A24C',
            grip: '#4A2B1D', tassel: '#C93B4B', blossom: '#D9434E', ink: '#3D2E28', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfSpreadRad = (spreadDeg * 0.5) * (Math.PI / 180);
    const L = strictLayout({
        S,
        pivotY: -0.042 * S,
        rInner: 0.215 * S,
        rOuter: 0.545 * S,
        halfSpreadRad,
        ribCount,
        guardThickX: 0.036 * S,
        guardWidthZ: 0.046 * S,
        leafThickX: 0.015 * S,
        rPivotPin: 0.018 * S,
        rGem: 0.034 * S,
        coreY: 0.068 * S,
        tasselY: -0.095 * S
    });

    const matSilk = makeMat('mat_fan_silk', 'primary_surface', {
        color: pal.silk, roughness: 0.62, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matGuard = makeMat('mat_fan_guard_wood', 'wood_natural', {
        color: pal.guard, roughness: 0.44, metalness: 0.06, microKind: 'wood'
    });
    const matBamboo = makeMat('mat_fan_bamboo', 'wood_natural', {
        color: pal.bamboo, roughness: 0.70, metalness: 0.03, microKind: 'wood'
    });
    const matMetal = makeMat('mat_fan_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGrip = makeMat('mat_fan_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matTassel = makeMat('mat_fan_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_fan_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fan_silk) matByName.mat_fan_silk.color.set(p.silk);
        if (matByName.mat_fan_guard_wood) matByName.mat_fan_guard_wood.color.set(p.guard);
        if (matByName.mat_fan_bamboo) matByName.mat_fan_bamboo.color.set(p.bamboo);
        if (matByName.mat_fan_metal) matByName.mat_fan_metal.color.set(p.metal);
        if (matByName.mat_fan_grip) matByName.mat_fan_grip.color.set(p.grip);
        if (matByName.mat_fan_tassel) matByName.mat_fan_tassel.color.set(p.tassel);
        if (matByName.mat_fan_gem) {
            matByName.mat_fan_gem.color.set(g);
            setDayEmissive(matByName.mat_fan_gem, g, 0.28);
            setNightEmissive(matByName.mat_fan_gem, g, 1.45);
        }
    });

    // 1. Ergonomic Pivot Hub & Grip Collar (centered around grip [0, 0, 0])
    const hubBolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.guardThickX * 1.42, 0.105 * S, 0.068 * S, 0.016 * S, 2, 2.45
    ), 0.12);
    const hubBolster = markNamedPart(makeMesh('fan_pivot_bolster', hubBolsterGeo, matGuard));
    hubBolster.position.set(0, L.pivotY + 0.022 * S, 0);
    animGroup.add(hubBolster);
    hubBolsterGeo.dispose();

    const gripWrapGeo = makeRoundedBox(
        L.guardThickX * 1.56, 0.062 * S, 0.074 * S, 0.014 * S, 2, 2.4
    );
    const gripWrap = markNamedPart(makeMesh('fan_grip_wrap', gripWrapGeo, matGrip));
    gripWrap.position.set(0, 0.002 * S, 0);
    animGroup.add(gripWrap);
    gripWrapGeo.dispose();

    const pinProfile = [
        [0, -0.036 * S], [L.rPivotPin * 0.72, -0.036 * S], [L.rPivotPin * 1.15, -0.029 * S],
        [L.rPivotPin * 0.85, -0.023 * S], [L.rPivotPin * 0.85, 0.023 * S],
        [L.rPivotPin * 1.15, 0.029 * S], [L.rPivotPin * 0.72, 0.036 * S], [0, 0.036 * S]
    ];
    const pinGeo = bakeConvexEdgeHighlight(makeLatheProfile(pinProfile, 14), 0.14);
    const pivotPin = markNamedPart(makeMesh('fan_pivot_pin', pinGeo, matMetal));
    pivotPin.position.set(0, L.pivotY, 0);
    pivotPin.rotation.z = -Math.PI * 0.5;
    animGroup.add(pivotPin);
    pinGeo.dispose();

    const rosetteGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.028 * S, 0.006 * S], [0.016 * S, 0.011 * S], [0, 0.013 * S]
    ], 12), 0.12);
    for (const sx of [-1, 1]) {
        const ros = makeMesh(`fan_pivot_rosette_${sx > 0 ? 'l' : 'r'}`, rosetteGeo, matMetal);
        ros.position.set(sx * (L.guardThickX * 0.72), L.pivotY, 0);
        ros.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(ros);
    }
    rosetteGeo.dispose();

    // 2. Decorative Lotus Collar & Rotating Core Jade Medallion (core_pivot)
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.024 * S], [0.042 * S, -0.024 * S], [0.048 * S, -0.016 * S],
        [0.034 * S, -0.010 * S], [0.034 * S, 0.010 * S],
        [0.048 * S, 0.016 * S], [0.042 * S, 0.024 * S], [0, 0.024 * S]
    ], 16), 0.14);
    const lotusCollar = markNamedPart(makeMesh('fan_lotus_collar', collarGeo, matMetal));
    lotusCollar.position.set(0, L.coreY, 0);
    lotusCollar.rotation.z = -Math.PI * 0.5;
    animGroup.add(lotusCollar);
    collarGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), 0.16);
    gemGeo.scale(0.95, 1.05, 1.05);
    corePivot.add(makeMesh('fan_core_jade_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 3. Sculpted Outer Guard Sticks (Front +Z & Back -Z Edges)
    const guardPts = [
        [-0.024 * S, -0.018 * S],
        [0.024 * S, -0.018 * S],
        [0.028 * S, 0.14 * S],
        [0.021 * S, L.rOuter * 0.74],
        [0.025 * S, L.rOuter + 0.018 * S],
        [0.008 * S, L.rOuter + 0.036 * S],
        [-0.014 * S, L.rOuter + 0.030 * S],
        [-0.022 * S, L.rOuter * 0.72],
        [-0.026 * S, 0.14 * S]
    ];
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, L.guardThickX, 0.006 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.14);
    const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.guardThickX * 1.18, 0.044 * S, 0.056 * S, 0.009 * S, 2, 2.5
    ), 0.14);
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        0.007 * S, 0.135 * S, 0.026 * S, 0.004 * S, 2, 2.5
    ), 0.12);
    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);

    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'front' : 'back';
        const ang = sz * L.halfSpreadRad;
        const stickGroup = markNamedPart(new THREE.Group());
        stickGroup.name = `fan_guard_stick_${tag}`;
        stickGroup.position.set(0, L.pivotY, 0);
        stickGroup.rotation.x = ang;
        animGroup.add(stickGroup);

        const stickMesh = makeMesh(`fan_guard_body_${tag}`, guardGeo, matGuard);
        stickGroup.add(stickMesh);

        for (const [fIdx, yFrac] of [0.36, 0.94].entries()) {
            const fer = makeMesh(`fan_guard_ferrule_${tag}_${fIdx}`, ferruleGeo, matMetal);
            fer.position.set(0, L.rOuter * yFrac, 0);
            stickGroup.add(fer);
        }

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const plaque = makeMesh(`fan_guard_plaque_${tag}_${sideTag}`, plaqueGeo, matMetal);
            plaque.position.set(sx * (L.guardThickX * 0.50 + 0.003 * S), L.rOuter * 0.64, 0);
            stickGroup.add(plaque);

            for (const [rIdx, ry] of [0.22, 0.82].entries()) {
                const riv = makeMesh(`fan_guard_rivet_${tag}_${sideTag}_${rIdx}`, rivetGeo, matMetal);
                riv.position.set(sx * (L.guardThickX * 0.54), L.rOuter * ry, 0);
                stickGroup.add(riv);
            }
        }
    }
    guardGeo.dispose();
    ferruleGeo.dispose();
    plaqueGeo.dispose();
    rivetGeo.dispose();

    // 4. Exposed Interior Bamboo Ribs (Throat Filigree, Driven by ribCount) + Outer Tip Finials
    const innerRibLen = L.rInner + 0.032 * S;
    const innerRibGeo = makeRoundedBox(0.008 * S, innerRibLen, 0.017 * S, 0.003 * S, 2, 2.3, 0.72);
    const tipFinialGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.leafThickX * 1.48, 0.026 * S, 0.024 * S, 0.006 * S, 2, 2.5
    ), 0.14);

    const interiorCount = L.ribCount - 2;
    for (let i = 1; i <= interiorCount; i++) {
        const t = i / (L.ribCount - 1);
        const ang = -L.halfSpreadRad + t * (2 * L.halfSpreadRad);
        const pleatShiftX = (i % 2 === 0 ? 1 : -1) * 0.0035 * S;

        const ribMesh = makeMesh(`fan_bamboo_rib_${i}`, innerRibGeo, matBamboo);
        const midR = innerRibLen * 0.5;
        ribMesh.position.set(pleatShiftX, L.pivotY + Math.cos(ang) * midR, Math.sin(ang) * midR);
        ribMesh.rotation.x = ang;
        animGroup.add(ribMesh);

        const tipMesh = makeMesh(`fan_rib_finial_${i}`, tipFinialGeo, matMetal);
        const tipR = L.rOuter + 0.004 * S;
        tipMesh.position.set(0, L.pivotY + Math.cos(ang) * tipR, Math.sin(ang) * tipR);
        tipMesh.rotation.x = ang;
        animGroup.add(tipMesh);
    }
    innerRibGeo.dispose();
    tipFinialGeo.dispose();

    // 5. Fluted Double-Sided Silk Canopy Leaf + Gilded Brocade Rim Arcs
    const leafPts = [];
    const subStepsPerFold = 2;
    const totalOuterSegs = (L.ribCount - 1) * subStepsPerFold;
    for (let i = 0; i <= totalOuterSegs; i++) {
        const u = i / totalOuterSegs;
        const ang = -L.halfSpreadRad + u * (2 * L.halfSpreadRad);
        const isMidFold = (i % subStepsPerFold) === 1;
        const r = L.rOuter + (isMidFold ? 0.010 * S : -0.004 * S);
        leafPts.push([Math.sin(ang) * r, Math.cos(ang) * r]);
    }
    const innerSegs = Math.max(12, L.ribCount * 2);
    for (let i = innerSegs; i >= 0; i--) {
        const u = i / innerSegs;
        const ang = -L.halfSpreadRad + u * (2 * L.halfSpreadRad);
        leafPts.push([Math.sin(ang) * L.rInner, Math.cos(ang) * L.rInner]);
    }

    const leafGeo = makeBeveledExtrude(leafPts, L.leafThickX, 0.003 * S, {
        axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2
    });
    const silkCanopy = markNamedPart(makeMesh('fan_silk_canopy', leafGeo, matSilk));
    silkCanopy.position.set(0, L.pivotY, 0);
    animGroup.add(silkCanopy);
    leafGeo.dispose();

    const outerArcPts = [];
    const innerArcPts = [];
    const rimSamples = Math.max(16, (L.ribCount - 1) * 2);
    for (let i = 0; i <= rimSamples; i++) {
        const u = i / rimSamples;
        const ang = -L.halfSpreadRad + u * (2 * L.halfSpreadRad);
        const rOut = L.rOuter + (i % 2 === 1 ? 0.010 * S : -0.003 * S);
        outerArcPts.push([0, L.pivotY + Math.cos(ang) * rOut, Math.sin(ang) * rOut]);
        innerArcPts.push([0, L.pivotY + Math.cos(ang) * L.rInner, Math.sin(ang) * L.rInner]);
    }
    const outerRimGeo = bakeConvexEdgeHighlight(makeTaperedTube(outerArcPts, 0.011 * S, {
        tubularSeg: rimSamples * 2, radialSeg: 8, profile: 'd_trim', aspect: 0.85, normalHint: [1, 0, 0]
    }), 0.14);
    const outerRim = markNamedPart(makeMesh('fan_silk_outer_rim', outerRimGeo, matMetal));
    animGroup.add(outerRim);
    outerRimGeo.dispose();

    const innerRimGeo = bakeConvexEdgeHighlight(makeTaperedTube(innerArcPts, 0.009 * S, {
        tubularSeg: rimSamples * 2, radialSeg: 8, profile: 'd_trim', aspect: 0.85, normalHint: [1, 0, 0]
    }), 0.12);
    const innerRim = markNamedPart(makeMesh('fan_silk_inner_rim', innerRimGeo, matMetal));
    animGroup.add(innerRim);
    innerRimGeo.dispose();

    // 6. Hand-Painted Ink-Wash Silk Art Decals (Front +X & Back -X Unobstructed Faces)
    const silkArtMat = makeCanvasDecal('mat_fan_silk_art', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);

        // Subtle radial pleat shading bands
        const bands = 9;
        for (let b = 0; b < bands; b++) {
            const x0 = (b / bands) * w;
            const bw = w / bands;
            const grad = ctx2d.createLinearGradient(x0, 0, x0 + bw, 0);
            grad.addColorStop(0, 'rgba(70, 50, 35, 0.14)');
            grad.addColorStop(0.5, 'rgba(255, 255, 255, 0.08)');
            grad.addColorStop(1, 'rgba(70, 50, 35, 0.14)');
            ctx2d.fillStyle = grad;
            ctx2d.fillRect(x0, h * 0.06, bw, h * 0.88);
        }

        // Ink-wash distant mountains
        ctx2d.fillStyle = pal.ink;
        ctx2d.globalAlpha = 0.24;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.06, h * 0.86);
        ctx2d.quadraticCurveTo(w * 0.24, h * 0.40, w * 0.44, h * 0.72);
        ctx2d.quadraticCurveTo(w * 0.66, h * 0.28, w * 0.94, h * 0.86);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.globalAlpha = 1.0;

        // Golden cloud scrolls
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 7;
        ctx2d.lineCap = 'round';
        for (const [cx, cy, r] of [[w * 0.22, h * 0.30, 26], [w * 0.76, h * 0.28, 28], [w * 0.50, h * 0.22, 22]]) {
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, r, Math.PI * 0.9, Math.PI * 2.1);
            ctx2d.stroke();
            ctx2d.beginPath();
            ctx2d.arc(cx + r * 0.85, cy + 4, r * 0.65, Math.PI * 1.0, Math.PI * 2.1);
            ctx2d.stroke();
        }

        // Curved ink plum branch
        ctx2d.strokeStyle = pal.ink;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.12, h * 0.78);
        ctx2d.bezierCurveTo(w * 0.34, h * 0.66, w * 0.52, h * 0.42, w * 0.82, h * 0.48);
        ctx2d.stroke();

        // Stylized lotus / plum blossoms
        const blooms = [
            [w * 0.30, h * 0.62, 20],
            [w * 0.48, h * 0.48, 24],
            [w * 0.66, h * 0.45, 22],
            [w * 0.79, h * 0.52, 16]
        ];
        for (const [bx, by, br] of blooms) {
            ctx2d.fillStyle = pal.blossom;
            for (let p = 0; p < 5; p++) {
                const a = (p / 5) * Math.PI * 2;
                ctx2d.beginPath();
                ctx2d.arc(bx + Math.cos(a) * br * 0.58, by + Math.sin(a) * br * 0.58, br * 0.46, 0, Math.PI * 2);
                ctx2d.fill();
            }
            ctx2d.fillStyle = pal.metal;
            ctx2d.beginPath();
            ctx2d.arc(bx, by, br * 0.26, 0, Math.PI * 2);
            ctx2d.fill();
        }

        // Traditional crimson artist chop seal
        ctx2d.fillStyle = '#C93B4B';
        ctx2d.fillRect(w * 0.83, h * 0.66, 30, 30);
        ctx2d.strokeStyle = '#FFF5E4';
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(w * 0.83 + 4, h * 0.66 + 4, 22, 22);
    }, { width: 512, height: 256, roughness: 0.56, metalness: 0.08, transparent: true });

    const decalW = Math.min(L.rOuter * Math.sin(L.halfSpreadRad) * 0.86, L.rOuter * 0.66);
    const decalH = (L.rOuter - L.rInner) * 0.58;
    const leafYMin = L.pivotY + L.rInner * Math.cos(L.halfSpreadRad);
    const leafYMax = L.pivotY + L.rOuter + 0.010 * S;
    const leafBBoxMidY = 0.5 * (leafYMin + leafYMax);
    const targetDecalY = L.pivotY + (L.rInner + L.rOuter) * 0.53;
    const offsetV = targetDecalY - leafBBoxMidY;

    mountSurfaceDecal('fan_silk_art_front', silkCanopy, silkArtMat, [decalW, decalH], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0, offsetV], parent: animGroup
    });
    mountSurfaceDecal('fan_silk_art_back', silkCanopy, silkArtMat, [decalW, decalH], {
        face: '-x', surfaceOffset: 0.0045 * S, offsetUV: [0, offsetV], parent: animGroup
    });

    // 7. Optional Jade Pendant & Flowing Skinned Silk Tassel
    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.017 * S, 0.005 * S, 6, 12);
        const bailRing = makeMesh('fan_tassel_bail_ring', ringGeo, matMetal);
        bailRing.position.set(0, L.tasselY + 0.018 * S, 0);
        bailRing.rotation.y = Math.PI * 0.5;
        animGroup.add(bailRing);
        ringGeo.dispose();

        const beadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.018 * S], [0.010 * S, -0.016 * S], [0.018 * S, -0.006 * S],
            [0.019 * S, 0.004 * S], [0.011 * S, 0.015 * S], [0, 0.018 * S]
        ], 12), 0.12);
        const jadeBead = markNamedPart(makeMesh('fan_tassel_jade_bead', beadGeo, matGem, false));
        jadeBead.position.set(0, L.tasselY - 0.010 * S, 0);
        animGroup.add(jadeBead);
        beadGeo.dispose();

        const capGeo = new THREE.CylinderGeometry(0.011 * S, 0.014 * S, 0.010 * S, 8);
        const beadCapTop = makeMesh('fan_tassel_cap_top', capGeo, matMetal);
        beadCapTop.position.set(0, L.tasselY + 0.005 * S, 0);
        animGroup.add(beadCapTop);
        const beadCapBot = makeMesh('fan_tassel_cap_bot', capGeo, matMetal);
        beadCapBot.position.set(0, L.tasselY - 0.025 * S, 0);
        beadCapBot.rotation.z = Math.PI;
        animGroup.add(beadCapBot);
        capGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.tasselY - 0.028 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('fan_silk_tassel', [
            [0, 0, 0],
            [0.006 * S, -0.062 * S, -0.008 * S],
            [0.010 * S, -0.132 * S, -0.014 * S]
        ], [0.014 * S, 0.024 * S, 0.010 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
                axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }
    }

    // 8. Standard Handheld Sockets & Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.pivotY + L.rOuter + 0.022 * S, 0], [0, 0, 0], {
        accepts: ['vfx_muzzle', 'vfx_trail']
    });
    addAutoCollider(animGroup, {
        name: 'col_silk_folding_fan', type: 'box', parentNode: animGroup, layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}