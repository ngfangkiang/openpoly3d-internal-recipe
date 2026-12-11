// Asset: giant_tailor_shears | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Oversized articulated tailor shears melee weapon with dual scissor pivots, ergonomic grip, and skinned ribbon tassel.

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
    affordances: ['equippable_melee', 'two_handed_optional', 'articulated_shears', 'energy_core'],
    sceneTags: ['weapon', 'shears', 'scissors', 'tailor', 'seamstress', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.94, min: 0.74, max: 1.14, step: 0.08 },
        shearOpen: { type: 'number', group: 'state', default: 0.34, min: 0.0, max: 1.0, step: 0.08 },
        hasRibbonTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Gilded Seamstress Shears', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.94, shearOpen: 0.34, hasRibbonTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Snips', values: { rarity: 'rare', accentColor: '', bladeLength: 0.74, shearOpen: 0.12, hasRibbonTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Atelier Greatshears', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.14, shearOpen: 0.56, hasRibbonTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Hallowed Mist Shears', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.98, shearOpen: 0.42, hasRibbonTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Iron Tailor Cleaver', values: { rarity: 'epic', accentColor: '#FF3B6B', bladeLength: 0.84, shearOpen: 0.0, hasRibbonTassel: false, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['seamstress_chibi_hero', 'enchanted_sewing_needle_lance', 'spindle_thread_shield', 'tailor_workshop_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.74, 1.14, 0.94);
    const shearOpen = clamp(options.shearOpen, 0.0, 1.0, 0.34);
    const hasRibbonTassel = options.hasRibbonTassel !== undefined ? Boolean(options.hasRibbonTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, shearOpen, hasRibbonTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C6D2DE', brass: '#9CA8B8', core: '#323842', grip: '#4D3526', cloth: '#2F6FD6', glow: '#38B6FF' },
        epic: { blade: '#BCC8DC', brass: '#7E65A8', core: '#262936', grip: '#3E2B3D', cloth: '#8E44AD', glow: '#00E5FF' },
        legendary: { blade: '#DFE7EF', brass: '#D4A24C', core: '#2D323C', grip: '#5A3A22', cloth: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.25 * S,
        rGrip: 0.026 * S,
        fulcrumY: 0.26 * S,
        coreY: 0.155 * S,
        bladeLen: bladeLength * S,
        bladeThickX: 0.026 * S,
        bladeXOff: 0.020 * S,
        rHub: 0.062 * S,
        hubSpanX: 0.092 * S,
        rCore: 0.030 * S,
        openRad: shearOpen * 0.42,
        hasRibbonTassel: hasRibbonTassel ? 1 : 0
    });

    const matBlade = makeMat('mat_shears_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matBrass = makeMat('mat_shears_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_shears_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matGrip = makeMat('mat_shears_grip', 'secondary_trim', { color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_shears_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_shears_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shears_blade) matByName.mat_shears_blade.color.set(p.blade);
        if (matByName.mat_shears_brass) matByName.mat_shears_brass.color.set(p.brass);
        if (matByName.mat_shears_core) matByName.mat_shears_core.color.set(p.core);
        if (matByName.mat_shears_grip) matByName.mat_shears_grip.color.set(p.grip);
        if (matByName.mat_shears_cloth) matByName.mat_shears_cloth.color.set(p.cloth);
        if (matByName.mat_shears_gem) {
            matByName.mat_shears_gem.color.set(g);
            setDayEmissive(matByName.mat_shears_gem, g, 0.32);
            setNightEmissive(matByName.mat_shears_gem, g, 1.45);
        }
    });

    // 1. Central Ergonomic Grip & Fulcrum Spine Bridge (anchored at [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const bolsterH = L.fulcrumY - gripRes.topY + 0.04 * S;
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, bolsterH, 0.064 * S, 0.012 * S, 2, 2.45));
    const bolsterMesh = markNamedPart(makeMesh('shears_fulcrum_bolster', bolsterGeo, matCore));
    bolsterMesh.position.set(0, gripRes.topY + bolsterH * 0.5 - 0.018 * S, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    // Ornate brass cage ribs flanking the arcane bobbin core
    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.044 * S, -0.050 * S], [0.044 * S, -0.050 * S],
        [0.056 * S, 0], [0.044 * S, 0.050 * S],
        [-0.044 * S, 0.050 * S], [-0.056 * S, 0]
    ], 0.012 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`bolster_filigree_${sx > 0 ? 'l' : 'r'}`, ribGeo, matBrass);
        cheek.position.set(sx * 0.028 * S, L.coreY, 0);
        animGroup.add(cheek);
    }
    ribGeo.dispose();

    // Arcane Bobbin Energy Core (core_pivot) nestled cleanly below fulcrum axle
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    const coreGem = makeMesh('shears_core_gem', gemGeo, matGem, false);
    coreGem.scale.set(1.15, 1.35, 1.15);
    corePivot.add(coreGem);
    gemGeo.dispose();

    const coreCollarGeo = makeLatheProfile([
        [0, -0.012 * S], [0.036 * S, -0.012 * S], [0.042 * S, -0.004 * S],
        [0.042 * S, 0.004 * S], [0.036 * S, 0.012 * S], [0, 0.012 * S]
    ], 14);
    for (const sy of [-1, 1]) {
        const cap = makeMesh(`core_bobbin_flange_${sy > 0 ? 'top' : 'bot'}`, coreCollarGeo, matBrass);
        cap.position.set(0, L.coreY + sy * 0.042 * S, 0);
        animGroup.add(cap);
    }
    coreCollarGeo.dispose();

    // 2. Central Brass Fulcrum Axle Hub + Circular Atelier Medallion Decals
    const halfSpan = L.hubSpanX * 0.5;
    const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -halfSpan], [L.rHub * 0.80, -halfSpan], [L.rHub, -halfSpan + 0.012 * S],
        [L.rHub * 0.92, -halfSpan + 0.022 * S], [L.rHub * 0.62, -halfSpan + 0.026 * S],
        [L.rHub * 0.62, halfSpan - 0.026 * S], [L.rHub * 0.92, halfSpan - 0.022 * S],
        [L.rHub, halfSpan - 0.012 * S], [L.rHub * 0.80, halfSpan], [0, halfSpan]
    ], 18), 0.14);
    hubGeo.rotateZ(-Math.PI * 0.5);
    const fulcrumHub = markNamedPart(makeMesh('shears_fulcrum_hub', hubGeo, matBrass));
    fulcrumHub.position.set(0, L.fulcrumY, 0);
    animGroup.add(fulcrumHub);
    hubGeo.dispose();

    const atelierDecalMat = makeCanvasDecal('mat_shears_atelier_seal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.14, h * 0.5 + Math.sin(ang) * h * 0.14);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.34, h * 0.5 + Math.sin(ang) * h * 0.34);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.35 });

    const decalDiam = L.rHub * 1.38;
    mountSurfaceDecal('fulcrum_seal_l', fulcrumHub, atelierDecalMat, [decalDiam, decalDiam], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('fulcrum_seal_r', fulcrumHub, atelierDecalMat, [decalDiam, decalDiam], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 3. Articulated Twin Shear Blades & Sweeping Tailor Finger Bows
    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

    function buildShearHalf(sideTag, sgnX, sgnZ, openAngleRad, isElongatedBow) {
        const pivotName = `blade_${sideTag}_pivot`;
        const pivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgnX * L.bladeXOff, L.fulcrumY, 0], {
            role: 'shear_blade', order: 'XYZ', axes: ['x'],
            limitsDeg: sgnZ > 0 ? { x: [-4, 34] } : { x: [-34, 4] }
        }));
        const offset = makeOffsetGroup(pivot, `blade_${sideTag}_offset`, { rot: [openAngleRad, 0, 0] });

        // Primary curved shear blade (axis: 'x' maps 2D (u, v) -> 3D (x, v, u))
        const bLen = L.bladeLen;
        const bladePts = [
            [-0.018 * S * sgnZ, -0.048 * S],
            [-0.003 * S * sgnZ, 0.08 * S],
            [-0.001 * S * sgnZ, bLen * 0.72],
            [0.016 * S * sgnZ, bLen],
            [0.068 * S * sgnZ, bLen * 0.85],
            [0.118 * S * sgnZ, bLen * 0.46],
            [0.108 * S * sgnZ, 0.09 * S],
            [0.060 * S * sgnZ, -0.042 * S]
        ];
        if (sgnZ < 0) bladePts.reverse();
        const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.007 * S, {
            axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
        }), 0.16);
        const bladeMesh = markNamedPart(makeMesh(`shear_blade_${sideTag}`, bladeGeo, matBlade));
        offset.add(bladeMesh);
        bladeGeo.dispose();

        // Stepped outer fuller inlay (zero Z-fighting, proud on outer face)
        const fullerPts = [
            [0.022 * S * sgnZ, 0.11 * S],
            [0.022 * S * sgnZ, bLen * 0.72],
            [0.068 * S * sgnZ, bLen * 0.64],
            [0.074 * S * sgnZ, 0.14 * S]
        ];
        if (sgnZ < 0) fullerPts.reverse();
        const fullerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(fullerPts, 0.009 * S, 0.003 * S, {
            axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
        }), 0.14);
        const fullerMesh = makeMesh(`blade_fuller_${sideTag}`, fullerGeo, matCore);
        fullerMesh.position.set(sgnX * (L.bladeThickX * 0.5 + 0.004 * S), 0, 0);
        offset.add(fullerMesh);
        fullerGeo.dispose();

        // Arcane stitch-line rune strip inlaid proud of the fuller
        if (roleProfile.enableEnergyCore) {
            const runeGeo = makeBeveledExtrude([
                [0.036 * S * sgnZ, 0.18 * S],
                [0.036 * S * sgnZ, bLen * 0.62],
                [0.052 * S * sgnZ, bLen * 0.58],
                [0.052 * S * sgnZ, 0.20 * S]
            ], 0.006 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 });
            const runeMesh = makeMesh(`blade_rune_${sideTag}`, runeGeo, matGem, false);
            runeMesh.position.set(sgnX * (L.bladeThickX * 0.5 + 0.009 * S), 0, 0);
            offset.add(runeMesh);
            runeGeo.dispose();
        }

        // Brass heel guard collar & domed rivets near pivot
        const heelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX + 0.012 * S, 0.105 * S, 0.095 * S, 0.012 * S, 2, 2.4));
        const heelMesh = makeMesh(`blade_heel_${sideTag}`, heelGeo, matBrass);
        heelMesh.position.set(0, 0.048 * S, 0.044 * S * sgnZ);
        offset.add(heelMesh);
        heelGeo.dispose();

        for (let i = 0; i < 2; i++) {
            const riv = makeMesh(`blade_rivet_${sideTag}_${i}`, rivetGeo, matBlade);
            riv.position.set(sgnX * (L.bladeThickX * 0.5 + 0.009 * S), (0.025 + i * 0.046) * S, 0.068 * S * sgnZ);
            offset.add(riv);
        }

        // Crossed lower handle shank (-sgnZ side relative to blade spine)
        const bowDirZ = -sgnZ;
        const shankPts = [
            [0, 0.012 * S, 0.010 * S * sgnZ],
            [0, -0.075 * S, 0.042 * S * bowDirZ],
            [0, -0.155 * S, 0.095 * S * bowDirZ],
            [0, -0.225 * S, 0.125 * S * bowDirZ]
        ];
        const shankGeo = bakeConvexEdgeHighlight(makeTaperedTube(shankPts, [0.026 * S, 0.022 * S, 0.020 * S, 0.022 * S], 14, 10, {
            profile: 'd_trim', aspect: 0.85, normalHint: [sgnX, 0, 0]
        }), 0.12);
        const shankMesh = markNamedPart(makeMesh(`shear_shank_${sideTag}`, shankGeo, matBrass));
        offset.add(shankMesh);
        shankGeo.dispose();

        // Sculpted ergonomic tailor finger bow (closed tapered tube loop)
        const bowPts = [];
        const bowRadii = [];
        const steps = 18;
        const cy = isElongatedBow ? -0.325 * S : -0.295 * S;
        const cz = (isElongatedBow ? 0.148 : 0.132) * S * bowDirZ;
        const ry = (isElongatedBow ? 0.118 : 0.088) * S;
        const rz = (isElongatedBow ? 0.076 : 0.074) * S;
        for (let i = 0; i < steps; i++) {
            const ang = (i / steps) * Math.PI * 2;
            bowPts.push([0, cy + Math.cos(ang) * ry, cz + Math.sin(ang) * rz * bowDirZ]);
            const outerWeight = 0.5 + 0.5 * Math.sin(ang);
            bowRadii.push((0.016 + 0.007 * outerWeight) * S);
        }
        const bowGeo = bakeConvexEdgeHighlight(makeTaperedTube(bowPts, bowRadii, 28, 10, {
            closed: true, profile: 'round'
        }), 0.14);
        const bowMesh = markNamedPart(makeMesh(`shear_bow_${sideTag}`, bowGeo, matBrass));
        offset.add(bowMesh);
        bowGeo.dispose();

        // Dark leather ergonomic inner-bow cushion collars
        const collarGeo = makeRoundedBox(0.036 * S, 0.044 * S, 0.036 * S, 0.010 * S, 2, 2.4);
        const collarMesh = makeMesh(`bow_collar_${sideTag}`, collarGeo, matGrip);
        collarMesh.position.set(0, -0.195 * S, 0.115 * S * bowDirZ);
        offset.add(collarMesh);
        collarGeo.dispose();

        // Tailor's signature swept finger-rest tang on the elongated multi-finger bow
        if (isElongatedBow) {
            const tangGeo = bakeConvexEdgeHighlight(makeTaperedTube([
                [0, cy - ry + 0.012 * S, cz + 0.010 * S * bowDirZ],
                [0, cy - ry - 0.042 * S, cz + 0.042 * S * bowDirZ],
                [0, cy - ry - 0.068 * S, cz + 0.018 * S * bowDirZ]
            ], [0.018 * S, 0.014 * S, 0.008 * S], 10, 8), 0.12);
            const tangMesh = makeMesh('shear_finger_rest_tang', tangGeo, matBrass);
            offset.add(tangMesh);
            tangGeo.dispose();
        }

        return { pivot, offset };
    }

    const frontHalf = buildShearHalf('front', 1, 1, L.openRad, true);
    const rearHalf = buildShearHalf('rear', -1, -1, -L.openRad, false);
    rivetGeo.dispose();

    // 4. Optional Structure: Pommel Velvet Pincushion Charm, Brass Thimble & Skinned Satin Ribbon Tassel
    if (hasRibbonTassel) {
        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('shears_pommel_ring', ringGeo, matBrass);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        // Mini brass tailor's thimble charm
        const thimbleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.016 * S, 0], [0.018 * S, 0.008 * S],
            [0.015 * S, 0.028 * S], [0.011 * S, 0.036 * S], [0, 0.038 * S]
        ], 12), 0.12);
        const thimble = makeMesh('charm_brass_thimble', thimbleGeo, matBrass);
        thimble.position.set(0.022 * S, gripRes.pommelBottomY - 0.048 * S, 0.012 * S);
        thimble.rotation.z = 0.25;
        animGroup.add(thimble);
        thimbleGeo.dispose();

        // Plump velvet pincushion charm + 3 decorative golden sewing pins
        const cushionGeo = makeSmoothBlob(0.026 * S, { wSeg: 12, hSeg: 10, amp: 0.06, freq: 3.2, scaleY: 0.78, seed: 42 });
        const cushion = markNamedPart(makeMesh('charm_velvet_pincushion', cushionGeo, matCloth));
        cushion.position.set(-0.020 * S, gripRes.pommelBottomY - 0.036 * S, -0.010 * S);
        animGroup.add(cushion);
        cushionGeo.dispose();

        const pinHeadGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
        const pinShaftGeo = new THREE.CylinderGeometry(0.0018 * S, 0.0018 * S, 0.028 * S, 6);
        const pinDirs = [[-0.5, 0.6, 0.4], [-0.7, 0.3, -0.4], [-0.3, -0.4, -0.7]];
        for (const [idx, dir] of pinDirs.entries()) {
            const v = new THREE.Vector3(dir[0], dir[1], dir[2]).normalize();
            const shaft = makeMesh(`pincushion_pin_shaft_${idx}`, pinShaftGeo, matBlade);
            shaft.position.set(
                cushion.position.x + v.x * 0.024 * S,
                cushion.position.y + v.y * 0.024 * S,
                cushion.position.z + v.z * 0.024 * S
            );
            shaft.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v);
            animGroup.add(shaft);

            const head = makeMesh(`pincushion_pin_head_${idx}`, pinHeadGeo, idx === 0 ? matGem : matBrass);
            head.position.set(
                cushion.position.x + v.x * 0.038 * S,
                cushion.position.y + v.y * 0.038 * S,
                cushion.position.z + v.z * 0.038 * S
            );
            animGroup.add(head);
        }
        pinHeadGeo.dispose();
        pinShaftGeo.dispose();

        // Skinned satin ribbon tassel hanging <= 0.15 * S
        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('shears_ribbon_tassel', [
            [0, 0, 0], [0.008 * S, -0.072 * S, -0.012 * S], [0.014 * S, -0.148 * S, -0.018 * S]
        ], [0.018 * S, 0.026 * S, 0.010 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.20
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 5. Standard Weapon Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.10 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', frontHalf.offset, [0, L.bladeLen, 0.016 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('tip_fx_secondary', rearHalf.offset, [0, L.bladeLen, -0.016 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_shears_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}