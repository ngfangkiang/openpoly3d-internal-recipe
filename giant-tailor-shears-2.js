// Asset: giant_tailor_shears | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted chunky vinyl-chibi giant tailor shears with dual X-hinged scissor blades, asymmetric finger/thumb bows, jeweled brass fulcrum, and skinned silk ribbon tassel.

export const meta = {
    id: 'giant_tailor_shears',
    name: 'Giant Tailor Shears',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'hinged_blades', 'energy_core'],
    sceneTags: ['weapon', 'shears', 'scissors', 'tailor', 'greatsword', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.90, min: 0.70, max: 1.12, step: 0.06 },
        openAmount: { type: 'number', group: 'state', default: 0.32, min: 0.0, max: 1.0, step: 0.08 },
        hasRibbonTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Seamstress Shears', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.90, openAmount: 0.32, hasRibbonTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Snips', values: { rarity: 'rare', accentColor: '', bladeLength: 0.70, openAmount: 0.16, hasRibbonTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Guillotine Shears', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.12, openAmount: 0.68, hasRibbonTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Spectral Threadcutter', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.96, openAmount: 0.48, hasRibbonTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Closed Duelist Shears', values: { rarity: 'epic', accentColor: '#FF3B6B', bladeLength: 0.82, openAmount: 0.0, hasRibbonTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'arcane_sewing_needle_lance', 'tailor_ribbon_cloak', 'enchanted_spool_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeFaceted, makeTaperedTube, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.70, 1.12, 0.90);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.32);
    const hasRibbonTassel = options.hasRibbonTassel !== undefined ? Boolean(options.hasRibbonTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, openAmount, hasRibbonTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C6D2DE', brass: '#9AA6B4', core: '#2E3440', grip: '#4A3222', ribbon: '#2F6FD6', glow: '#2F81F7' },
        epic: { blade: '#BCC6DC', brass: '#7E64A8', core: '#252834', grip: '#3A2838', ribbon: '#A371F7', glow: '#FF3B6B' },
        legendary: { blade: '#DCE4EC', brass: '#D4A24C', core: '#2C313A', grip: '#5A3A22', ribbon: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.25 * S,
        rGrip: 0.025 * S,
        pivotY: 0.23 * S,
        bladeLen: bladeLength * S,
        bladeThickX: 0.026 * S,
        bladeXOffset: 0.017 * S,
        rWasher: 0.044 * S,
        rBolt: 0.032 * S,
        boltHalfLen: 0.056 * S,
        rGem: 0.024 * S,
        rRivet: 0.010 * S,
        maxOpenRad: 0.44,
        openRad: openAmount * 0.44,
        bowThickX: 0.032 * S
    });

    const matBlade = makeMat('mat_shears_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_shears_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_shears_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_shears_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matRibbon = makeMat('mat_shears_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_shears_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shears_blade) matByName.mat_shears_blade.color.set(p.blade);
        if (matByName.mat_shears_brass) matByName.mat_shears_brass.color.set(p.brass);
        if (matByName.mat_shears_core) matByName.mat_shears_core.color.set(p.core);
        if (matByName.mat_shears_grip) matByName.mat_shears_grip.color.set(p.grip);
        if (matByName.mat_shears_ribbon) matByName.mat_shears_ribbon.color.set(p.ribbon);
        if (matByName.mat_shears_gem) {
            matByName.mat_shears_gem.color.set(g);
            setDayEmissive(matByName.mat_shears_gem, g, 0.35);
            setNightEmissive(matByName.mat_shears_gem, g, 1.45);
        }
    });

    // 1. Central ergonomic grip anchored strictly at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'shears_central_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Central fulcrum yoke connecting grip top to scissor pivot axle
    const yokeH = L.pivotY - gripRes.topY + 0.036 * S;
    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, yokeH, 0.088 * S, 0.014 * S, 2, 2.5, 1.18), 0.12);
    const yokeMesh = markNamedPart(makeMesh('shears_fulcrum_yoke', yokeGeo, matCore));
    yokeMesh.position.set(0, gripRes.topY + yokeH * 0.5 - 0.014 * S, 0);
    animGroup.add(yokeMesh);
    yokeGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.068 * S, -0.016 * S], [0.068 * S, -0.016 * S],
        [0.056 * S, 0.022 * S], [0, 0.032 * S], [-0.056 * S, 0.022 * S]
    ], 0.072 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const collarMesh = markNamedPart(makeMesh('shears_yoke_collar', collarGeo, matBrass));
    collarMesh.position.set(0, gripRes.topY + 0.012 * S, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    // Brass tension washer seated cleanly between the two scissor halves
    const washerGeo = makeLatheProfile([
        [0, -0.005 * S], [L.rWasher, -0.005 * S], [L.rWasher * 1.04, 0],
        [L.rWasher, 0.005 * S], [0, 0.005 * S]
    ], 18);
    const washerMesh = makeMesh('shears_tension_washer', washerGeo, matBrass);
    washerMesh.rotation.z = -Math.PI * 0.5;
    washerMesh.position.set(0, L.pivotY, 0);
    animGroup.add(washerMesh);
    washerGeo.dispose();

    // Giant turned brass fulcrum bolt along X
    const boltGeo = makeLatheProfile([
        [0, -L.boltHalfLen],
        [L.rBolt * 0.85, -L.boltHalfLen],
        [L.rBolt * 1.16, -L.boltHalfLen + 0.012 * S],
        [L.rBolt * 1.16, -L.boltHalfLen + 0.024 * S],
        [L.rBolt * 0.78, -L.boltHalfLen + 0.028 * S],
        [L.rBolt * 0.78, L.boltHalfLen - 0.028 * S],
        [L.rBolt * 1.16, L.boltHalfLen - 0.024 * S],
        [L.rBolt * 1.16, L.boltHalfLen - 0.012 * S],
        [L.rBolt * 0.85, L.boltHalfLen],
        [0, L.boltHalfLen]
    ], 20);
    const boltMesh = markNamedPart(makeMesh('shears_fulcrum_bolt', boltGeo, matBrass));
    boltMesh.rotation.z = -Math.PI * 0.5;
    boltMesh.position.set(0, L.pivotY, 0);
    animGroup.add(boltMesh);
    boltGeo.dispose();

    // Jeweled energy core inside the fulcrum bolt
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.pivotY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), 0.14);
    for (const sx of [-1, 1]) {
        const gem = makeMesh(`shears_core_gem_${sx > 0 ? 'l' : 'r'}`, gemGeo, matGem, false);
        gem.scale.set(0.55, 1.0, 1.0);
        gem.position.set(sx * (L.boltHalfLen - 0.002 * S), 0, 0);
        corePivot.add(gem);
    }
    gemGeo.dispose();

    // Shared 256px ornate tailor filigree & ruler etching decal
    const etchingMat = makeCanvasDecal('mat_shears_etching', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(16, 12, w - 32, h - 24);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, 28);
        ctx2d.lineTo(w * 0.5, h - 28);
        ctx2d.stroke();
        for (let i = 0; i < 9; i++) {
            const y = 36 + i * ((h - 72) / 8);
            const len = i % 2 === 0 ? 34 : 20;
            ctx2d.strokeStyle = pal.brass;
            ctx2d.lineWidth = i % 2 === 0 ? 5 : 3;
            ctx2d.beginPath();
            ctx2d.moveTo(22, y);
            ctx2d.lineTo(22 + len, y);
            ctx2d.moveTo(w - 22, y);
            ctx2d.lineTo(w - 22 - len, y);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, 18, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.core;
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('XII', w * 0.5, h * 0.24, w * 0.6);
    }, { width: 256, height: 512, roughness: 0.26, metalness: 0.35, alphaTest: 0.15 });

    // Helper closure inside buildAsset to generate ellipse points (ccw = true for outer, false for hole)
    const makeEllipse2D = (cu, cv, ru, rv, segs, ccw) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2 * (ccw ? 1 : -1);
            pts.push([cu + Math.cos(a) * ru, cv + Math.sin(a) * rv]);
        }
        return pts;
    };

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    // Helper closure inside buildAsset to build one complete scissor half (side: +1 front/left-X, -1 rear/right-X)
    const buildShearHalf = (side) => {
        const isFront = side > 0;
        const tag = isFront ? 'front' : 'rear';
        const pivotName = `blade_${tag}_pivot`;
        const bladePivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [side * L.bladeXOffset, L.pivotY, 0], {
            role: 'hinge_blade', order: 'XYZ', axes: ['x'],
            limitsDeg: isFront ? { x: [-4, 28] } : { x: [-28, 4] }
        }));
        const bladeOffset = makeOffsetGroup(bladePivot, `blade_${tag}_offset`, {
            rot: [side * L.openRad, 0, 0]
        });

        // Sculpted chunky shear blade (2D u -> +Z, v -> +Y; spine on side*+Z, cutting edge near 0)
        const bL = L.bladeLen;
        const s = side;
        const rawBladePts = [
            [-s * 0.012 * S, -0.052 * S],
            [s * 0.056 * S, -0.048 * S],
            [s * 0.088 * S, 0.045 * S],
            [s * 0.104 * S, bL * 0.24],
            [s * 0.094 * S, bL * 0.56],
            [s * 0.064 * S, bL * 0.82],
            [s * 0.022 * S, bL * 0.96],
            [0, bL],
            [-s * 0.006 * S, bL * 0.88],
            [-s * 0.012 * S, bL * 0.48],
            [-s * 0.014 * S, 0.06 * S]
        ];
        const bladePts = isFront ? rawBladePts : rawBladePts.slice().reverse();
        const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.006 * S, {
            axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
        }), 0.15);
        const bladeMesh = markNamedPart(makeMesh(`shears_blade_${tag}`, bladeGeo, matBlade));
        bladeOffset.add(bladeMesh);
        bladeGeo.dispose();

        // Dark recessed fuller inlay on outer blade face
        const fullerGeo = makeRecessedPanel(0.012 * S, bL * 0.44, 0.046 * S, 0.008 * S, 0.005 * S, 0.003 * S, {
            upAxis: isFront ? '+x' : '-x'
        });
        const fullerMesh = makeMesh(`shears_fuller_${tag}`, fullerGeo, matCore);
        fullerMesh.position.set(s * (L.bladeThickX * 0.50 + 0.002 * S), bL * 0.38, s * 0.044 * S);
        bladeOffset.add(fullerMesh);
        fullerGeo.dispose();

        // Ornate brass spine ridge along outer curve
        const spinePts = [
            [s * 0.004 * S, 0.04 * S, s * 0.082 * S],
            [s * 0.004 * S, bL * 0.26, s * 0.098 * S],
            [s * 0.004 * S, bL * 0.56, s * 0.088 * S],
            [s * 0.004 * S, bL * 0.80, s * 0.058 * S]
        ];
        const spineGeo = bakeConvexEdgeHighlight(makeTaperedTube(spinePts, [0.014 * S, 0.016 * S, 0.012 * S, 0.007 * S], 16, 8, {
            profile: 'd_trim', aspect: 1.15, normalHint: [0, 0, s]
        }), 0.14);
        const spineMesh = makeMesh(`shears_spine_trim_${tag}`, spineGeo, matBrass);
        bladeOffset.add(spineMesh);
        spineGeo.dispose();

        // Localized arcane stitch-rune strip inside fuller (<= 10% accent)
        if (roleProfile.enableEnergyCore) {
            const runeGeo = makeRoundedBox(0.008 * S, bL * 0.30, 0.014 * S, 0.003 * S, 2, 2.4);
            const runeMesh = makeMesh(`shears_rune_${tag}`, runeGeo, matGem, false);
            runeMesh.position.set(s * (L.bladeThickX * 0.50 + 0.005 * S), bL * 0.38, s * 0.044 * S);
            bladeOffset.add(runeMesh);
            runeGeo.dispose();
        }

        // Filigree & ruler decal mounted cleanly on outer blade face
        mountSurfaceDecal(`shears_decal_${tag}`, bladeMesh, etchingMat, [0.056 * S, bL * 0.28], {
            face: isFront ? '+x' : '-x',
            surfaceOffset: 0.0045 * S,
            offsetUV: [s * 0.010 * S, bL * 0.22],
            parent: bladeOffset
        });

        // Curved brass handle shank crossing from pivot (0, 0) to opposite-Z handle bow
        const bowU = isFront ? -0.145 * S : 0.138 * S;
        const bowV = isFront ? -0.225 * S : -0.205 * S;
        const shankPts = [
            [0, -0.018 * S, 0],
            [0, -0.075 * S, bowU * 0.34],
            [0, -0.135 * S, bowU * 0.72],
            [0, bowV + 0.055 * S, bowU * 0.92]
        ];
        const shankGeo = bakeConvexEdgeHighlight(makeTaperedTube(shankPts, [0.024 * S, 0.022 * S, 0.020 * S, 0.022 * S], 14, 10, {
            profile: 'rect', aspect: 0.82, normalHint: [1, 0, 0]
        }), 0.14);
        const shankMesh = markNamedPart(makeMesh(`shears_shank_${tag}`, shankGeo, matBrass));
        bladeOffset.add(shankMesh);
        shankGeo.dispose();

        // Asymmetric hollow tailor finger bow (elongated multi-finger oval on front, rounder thumb bow on rear)
        const ruOut = (isFront ? 0.088 : 0.078) * S;
        const rvOut = (isFront ? 0.122 : 0.094) * S;
        const rimT = 0.030 * S;
        const outerLoop = makeEllipse2D(bowU, bowV, ruOut, rvOut, 24, true);
        const innerHole = makeEllipse2D(bowU, bowV, ruOut - rimT, rvOut - rimT, 20, false);
        const bowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerLoop, L.bowThickX, 0.007 * S, {
            axis: 'x', bevelSegments: 2, holes: [innerHole]
        }), 0.14);
        const bowMesh = markNamedPart(makeMesh(`shears_bow_${tag}`, bowGeo, matBrass));
        bladeOffset.add(bowMesh);
        bowGeo.dispose();

        // Dark leather cushion pad wrapping outer handle bow rim
        const padGeo = makeTaperedTube([
            [0, bowV + rvOut * 0.55, bowU + (isFront ? -ruOut * 0.78 : ruOut * 0.78)],
            [0, bowV, bowU + (isFront ? -ruOut * 0.98 : ruOut * 0.98)],
            [0, bowV - rvOut * 0.55, bowU + (isFront ? -ruOut * 0.78 : ruOut * 0.78)]
        ], [0.015 * S, 0.018 * S, 0.015 * S], 12, 8, { profile: 'round' });
        const padMesh = makeMesh(`shears_bow_cushion_${tag}`, padGeo, matGrip);
        bladeOffset.add(padMesh);
        padGeo.dispose();

        // Asymmetric ergonomic thumb-rest / finger-rest tang spur
        const spurDir = isFront ? -1 : 1;
        const spurGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [0, bowV - rvOut * 0.72, bowU + spurDir * ruOut * 0.35],
            [0, bowV - rvOut * 1.15, bowU + spurDir * ruOut * 0.78],
            [0, bowV - rvOut * 1.30, bowU + spurDir * ruOut * 1.08]
        ], [0.016 * S, 0.013 * S, 0.007 * S], 12, 8, { profile: 'round' }), 0.14);
        const spurMesh = makeMesh(`shears_tang_spur_${tag}`, spurGeo, matBrass);
        bladeOffset.add(spurMesh);
        spurGeo.dispose();

        // Sculpted bolster collar & chunky domed rivets on outer face
        const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.18, 0.054 * S, 0.062 * S, 0.010 * S, 2, 2.5), 0.12);
        const bolsterMesh = makeMesh(`shears_bolster_${tag}`, bolsterGeo, matCore);
        bolsterMesh.position.set(0, 0.048 * S, s * 0.046 * S);
        bladeOffset.add(bolsterMesh);
        bolsterGeo.dispose();

        for (let r = 0; r < 2; r++) {
            const riv = makeMesh(`shears_rivet_${tag}_${r + 1}`, rivetGeo, matBrass);
            riv.position.set(s * (L.bladeThickX * 0.56), (0.048 + r * 0.10) * S, s * (0.048 + r * 0.022) * S);
            bladeOffset.add(riv);
        }

        return { bladePivot, bladeOffset };
    };

    const frontHalf = buildShearHalf(1);
    buildShearHalf(-1);
    rivetGeo.dispose();

    // 3. Optional skinned tailor's silk ribbon tassel & golden thimble charm at pommel
    if (hasRibbonTassel) {
        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('shears_pommel_ring', ringGeo, matBrass);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const thimbleGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.016 * S, 0.020 * S],
            [0.012 * S, 0.036 * S], [0, 0.040 * S]
        ], 12);
        const thimbleMesh = makeMesh('shears_thimble_charm', thimbleGeo, matBrass);
        thimbleMesh.position.set(0, gripRes.pommelBottomY - 0.050 * S, 0.014 * S);
        thimbleMesh.rotation.x = 0.25;
        animGroup.add(thimbleMesh);
        thimbleGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('shears_ribbon_tassel', [
            [0, 0, 0], [0.008 * S, -0.072 * S, -0.012 * S], [0.014 * S, -0.148 * S, -0.020 * S]
        ], [0.018 * S, 0.026 * S, 0.010 * S], matRibbon, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.20
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 4. Strongly-bound sockets & analytical collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.092 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', frontHalf.bladeOffset, [0, L.bladeLen, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_shears_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}